<?php
namespace App\Controller;

use App\Controller\AppController;
use Cake\Http\Exception\NotFoundException;
use Cake\ORM\Locator\LocatorAwareTrait;

class ProfileController extends AppController
{
    use LocatorAwareTrait;

    /**
     * Display user profile page
     */
    public function index()
    {
        // Obtener el usuario autenticado
        $userIdentity = $this->Authentication->getIdentity();
        
        if (!$userIdentity) {
            return $this->redirect(['controller' => 'XservUsuarios', 'action' => 'login']);
        }

        // Obtener la entidad del usuario desde la BD
        $usuariosTable = $this->fetchTable('XservUsuarios');
        $usuario = $usuariosTable->get($userIdentity->get('id'));
        
        if (!$usuario) {
            throw new NotFoundException('Usuario no encontrado');
        }

        // Verificación de autorización
        $this->Authorization->authorize($usuario, 'view');

        // Obtener reservas finalizadas si el usuario tiene cliente vinculado
        $reservasFinalizadas = [];
        $clientesTable = $this->fetchTable('XservClientes');
        $cliente = $clientesTable->findByUsuarioId($usuario->id)->first();
        
        if ($cliente) {
            $reservasTable = $this->fetchTable('XservReservas');
            $reservasFinalizadas = $reservasTable->find()
                ->where(['cliente_id' => $cliente->id, 'estado' => 'completada'])
                ->contain(['Asignaciones' => ['Chofer'], 'Valoraciones'])
                ->order(['updated_at' => 'DESC'])
                ->toArray();
        }

        // Pasar datos a la vista
        $this->set(compact('usuario', 'reservasFinalizadas'));
        $this->viewBuilder()->disableAutoLayout();
    }

    /**
     * Edit user profile
     */
    public function edit()
    {
        // Obtener el usuario autenticado
        $userIdentity = $this->Authentication->getIdentity();
        
        if (!$userIdentity) {
            return $this->redirect(['controller' => 'XservUsuarios', 'action' => 'login']);
        }

        // Obtener la entidad del usuario desde la BD
        $usuariosTable = $this->fetchTable('XservUsuarios');
        $usuario = $usuariosTable->get($userIdentity->get('id'), [
            'contain' => ['XservChoferes']
        ]);
        
        if (!$usuario) {
            throw new NotFoundException('Usuario no encontrado');
        }

        // Verificación de autorización
        $this->Authorization->authorize($usuario, 'edit');

        // Obtener perfil de chofer si aplica
        $chofer = null;
        if ($usuario->rol === 'chofer' && !empty($usuario->xserv_chofere)) {
            $chofer = $usuario->xserv_chofere;
        }

        // Procesar POST
        if ($this->getRequest()->is(['post', 'put'])) {
            // Debug: Log de datos recibidos
            \Cake\Log\Log::debug('POST recibido en profile/edit');
            \Cake\Log\Log::debug('Rol usuario: ' . $usuario->rol);
            \Cake\Log\Log::debug('Tiene chofer: ' . ($chofer ? 'Sí' : 'No'));
            
            // Debug: Ver todos los datos POST
            $allData = $this->getRequest()->getData();
            \Cake\Log\Log::debug('Claves de POST: ' . implode(', ', array_keys($allData)));
            \Cake\Log\Log::debug('Content-Type: ' . $this->getRequest()->getHeaderLine('Content-Type'));
            
            // Debug: Ver FILES
            $files = $this->getRequest()->getUploadedFiles();
            \Cake\Log\Log::debug('Archivos en $_FILES: ' . implode(', ', array_keys($files)));
            if (!empty($files)) {
                foreach ($files as $key => $file) {
                    \Cake\Log\Log::debug("  $key: " . (is_object($file) ? get_class($file) : gettype($file)));
                }
            }
            
            $usuario = $usuariosTable->patchEntity($usuario, $this->getRequest()->getData(), [
                'fields' => ['nombre', 'username', 'correo', 'telefono']
            ]);

            // Manejar foto del chofer si es rol chofer (IGUAL AL ADMIN)
            if ($usuario->rol === 'chofer' && $chofer) {
                $choferesTable = $this->fetchTable('XservChoferes');
                $choferEntity = $choferesTable->get($chofer->id);
                $data = $this->getRequest()->getData();
                
                // Manejar carga de archivo (IDÉNTICO AL ADMIN)
                if (!empty($data['foto']) && $data['foto']->getSize() > 0) {
                    $uploadDir = WWW_ROOT . 'img' . DS . 'choferes' . DS;
                    
                    // Crear directorio si no existe
                    if (!is_dir($uploadDir)) {
                        mkdir($uploadDir, 0755, true);
                    }
                    
                    // Eliminar foto anterior si existe
                    if (!empty($choferEntity->foto_url)) {
                        $oldPath = WWW_ROOT . ltrim($choferEntity->foto_url, '/');
                        if (is_file($oldPath)) {
                            unlink($oldPath);
                        }
                    }
                    
                    $file = $data['foto'];
                    $filename = time() . '_' . $file->getClientFilename();
                    $filepath = $uploadDir . $filename;
                    
                    // Mover archivo cargado
                    try {
                        $file->moveTo($filepath);
                        $data['foto_url'] = '/img/choferes/' . $filename;
                    } catch (\Exception $e) {
                        $this->Flash->error('Error al subir la imagen.');
                        return;
                    }
                }
                
                // Eliminar la clave 'foto' si existe (no es parte del modelo)
                unset($data['foto']);
                
                // Actualizar los datos del usuario con los datos modificados
                $usuario = $usuariosTable->patchEntity($usuario, $data, [
                    'fields' => ['nombre', 'username', 'correo', 'telefono']
                ]);
                
                // Guardar usuario
                if ($usuariosTable->save($usuario)) {
                    // Ahora actualizar el chofer con foto_url
                    if (isset($data['foto_url'])) {
                        $choferEntity = $choferesTable->patchEntity($choferEntity, ['foto_url' => $data['foto_url']]);
                        $choferesTable->save($choferEntity);
                        $this->Flash->success('Foto actualizada exitosamente.');
                    } else {
                        $this->Flash->success('Tu perfil ha sido actualizado exitosamente.');
                    }
                    return $this->redirect(['action' => 'index']);
                } else {
                    $this->Flash->error('No se pudo guardar los cambios. Por favor intenta nuevamente.');
                }
            }

            // Validar y guardar usuario
            if ($usuariosTable->save($usuario)) {
                $this->Flash->success('Tu perfil ha sido actualizado exitosamente.');
                return $this->redirect(['action' => 'index']);
            } else {
                $this->Flash->error('No se pudo guardar los cambios. Por favor intenta nuevamente.');
            }
        }

        // Pasar datos a la vista
        $this->set(compact('usuario', 'chofer'));
        $this->viewBuilder()->disableAutoLayout();
    }

    /**
     * Configuración de preferencias para choferes
     */
    public function settings()
    {
        // Obtener el usuario autenticado
        $userIdentity = $this->Authentication->getIdentity();
        
        if (!$userIdentity) {
            return $this->redirect(['controller' => 'XservUsuarios', 'action' => 'login']);
        }

        // Obtener la entidad del usuario desde la BD
        $usuariosTable = $this->fetchTable('XservUsuarios');
        $usuario = $usuariosTable->get($userIdentity->get('id'));
        
        if (!$usuario) {
            throw new NotFoundException('Usuario no encontrado');
        }

        // Verificación de autorización
        $this->Authorization->authorize($usuario, 'view');

        // Procesar POST (actualizar preferencias)
        if ($this->getRequest()->is(['post', 'put'])) {
            $data = $this->getRequest()->getData();
            
            // Campos que se pueden actualizar
            $allowedFields = [
                'notificaciones_activadas',
                'recibir_ofertas',
                'compartir_ubicacion',
                'modo_disponible'
            ];
            
            $usuario = $usuariosTable->patchEntity($usuario, $data, [
                'fields' => $allowedFields
            ]);

            if ($usuariosTable->save($usuario)) {
                $this->Flash->success('Tus preferencias han sido guardadas exitosamente.');
                return $this->redirect(['action' => 'settings']);
            } else {
                $this->Flash->error('No se pudo guardar los cambios. Por favor intenta nuevamente.');
            }
        }

        // Pasar datos a la vista
        $this->set(compact('usuario'));
        $this->viewBuilder()->disableAutoLayout();
    }

    /**
     * Viajes completados del cliente pendientes de valorar y sus valoraciones.
     *
     * Alimenta la página /rateservice.
     *
     * @return \Cake\Http\Response
     */
    public function misValoraciones()
    {
        $this->Authorization->skipAuthorization();
        $this->request->allowMethod(['get']);

        $userIdentity = $this->Authentication->getIdentity();
        $cliente = $userIdentity
            ? $this->fetchTable('XservClientes')->find()->where(['usuario_id' => $userIdentity->get('id')])->first()
            : null;

        $sinValorar = [];
        $valoraciones = [];

        if ($cliente) {
            $reservas = $this->fetchTable('XservReservas')->find()
                ->where(['XservReservas.cliente_id' => $cliente->id, 'XservReservas.estado' => 'completada'])
                ->contain([
                    'Servicios',
                    'Valoraciones',
                    'Asignaciones' => ['Chofer' => ['Usuarios'], 'Vehiculos'],
                ])
                ->order(['XservReservas.fecha' => 'DESC'])
                ->all();

            foreach ($reservas as $reserva) {
                $asignacion = $reserva->asignaciones[0] ?? null;
                $base = [
                    'id' => $reserva->id,
                    'codigo' => $reserva->codigo_reserva,
                    'servicio' => $reserva->servicio->nombre ?? null,
                    'origen' => $reserva->punto_recogida,
                    'destino' => $reserva->punto_destino,
                    'fecha' => $reserva->fecha?->format('Y-m-d'),
                    'chofer' => $asignacion?->chofer?->usuario?->nombre,
                    'choferFoto' => $asignacion?->chofer?->foto_url,
                    'bus' => $asignacion?->vehiculo
                        ? trim(($asignacion->vehiculo->nombre_unidad ?? '') . ' · ' . $asignacion->vehiculo->placa)
                        : null,
                    'busFoto' => $asignacion?->vehiculo?->foto_url,
                ];

                $val = $reserva->valoracione ?? $reserva->valoracion ?? null;
                if (!$val) {
                    $sinValorar[] = $base;
                    continue;
                }

                $valoraciones[] = $base + [
                    'valoracionId' => $val->id,
                    'calificacion' => (int)$val->calificacion,
                    'puntualidad' => $val->puntuacion_puntualidad !== null ? (int)$val->puntuacion_puntualidad : null,
                    'limpieza' => $val->puntuacion_limpieza !== null ? (int)$val->puntuacion_limpieza : null,
                    'comentarios' => $val->comentarios,
                    'estadoModeracion' => $val->estado_moderacion,
                    'fechaValoracion' => $val->created_at?->format('Y-m-d'),
                ];
            }
        }

        return $this->response
            ->withType('application/json')
            ->withStringBody(json_encode(
                ['success' => (bool)$cliente, 'sinValorar' => $sinValorar, 'valoraciones' => $valoraciones],
                JSON_UNESCAPED_UNICODE
            ));
    }

    /**
     * Guardar (crear o completar) la valoración de una reserva del cliente.
     *
     * Cuerpo JSON: { reserva_id, tipo: chofer|bus|servicio, calificacion: 1-5, comentarios }
     *   chofer   -> puntuacion_puntualidad
     *   bus      -> puntuacion_limpieza
     *   servicio -> calificacion (valoración general)
     * Cada envío completa la misma fila (una valoración por reserva).
     *
     * @return \Cake\Http\Response
     */
    public function saveValoracion()
    {
        $this->Authorization->skipAuthorization();
        $this->request->allowMethod(['post']);

        $json = function (array $body, int $status = 200) {
            return $this->response
                ->withStatus($status)
                ->withType('application/json')
                ->withStringBody(json_encode($body, JSON_UNESCAPED_UNICODE));
        };

        $userIdentity = $this->Authentication->getIdentity();
        if (!$userIdentity) {
            return $json(['success' => false, 'message' => 'No autenticado'], 401);
        }

        $data = $this->request->getData() ?: (json_decode((string)$this->request->getBody(), true) ?? []);
        $reservaId = (int)($data['reserva_id'] ?? 0);
        $tipo = $data['tipo'] ?? 'servicio';
        $puntos = (int)($data['calificacion'] ?? 0);

        if (!$reservaId || $puntos < 1 || $puntos > 5 || !in_array($tipo, ['chofer', 'bus', 'servicio'], true)) {
            return $json(['success' => false, 'message' => 'Datos inválidos'], 400);
        }

        $reserva = $this->fetchTable('XservReservas')->find()->where(['id' => $reservaId])->first();
        $cliente = $this->fetchTable('XservClientes')->find()
            ->where(['usuario_id' => $userIdentity->get('id')])
            ->first();

        if (!$reserva || !$cliente || (int)$reserva->cliente_id !== (int)$cliente->id) {
            return $json(['success' => false, 'message' => 'No autorizado'], 403);
        }
        if ($reserva->estado !== 'completada') {
            return $json(['success' => false, 'message' => 'Solo se pueden valorar viajes completados'], 400);
        }

        $valoracionesTable = $this->fetchTable('XservValoraciones');
        $valoracion = $valoracionesTable->find()->where(['reserva_id' => $reservaId])->first()
            ?? $valoracionesTable->newEntity([
                'reserva_id' => $reservaId,
                'calificacion' => $puntos,
                'mostrar_en_web' => true,
                'estado_moderacion' => 'pendiente',
            ]);

        $campo = ['chofer' => 'puntuacion_puntualidad', 'bus' => 'puntuacion_limpieza', 'servicio' => 'calificacion'][$tipo];
        $valoracion->set($campo, $puntos);

        $comentario = trim((string)($data['comentarios'] ?? ''));
        if ($comentario !== '') {
            $etiqueta = ['chofer' => 'Chofer', 'bus' => 'Vehículo', 'servicio' => 'Servicio'][$tipo];
            $previo = trim((string)$valoracion->comentarios);
            $valoracion->set('comentarios', ($previo !== '' ? $previo . "\n" : '') . $etiqueta . ': ' . $comentario);
        }

        if ($valoracionesTable->save($valoracion)) {
            return $json(['success' => true, 'message' => 'Valoración guardada', 'id' => $valoracion->id]);
        }

        return $json(['success' => false, 'message' => 'Error al guardar la valoración', 'errors' => $valoracion->getErrors()], 422);
    }
}

