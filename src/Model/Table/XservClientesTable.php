<?php
declare(strict_types=1);

namespace App\Model\Table;

use Cake\ORM\Table;
use Cake\Validation\Validator;

/**
 * XservClientes Model
 *
 * @method \App\Model\Entity\XservCliente newEmptyEntity()
 * @method \App\Model\Entity\XservCliente newEntity(array $data, array $options = [])
 * @method array<\App\Model\Entity\XservCliente> newEntities(array $data, array $options = [])
 * @method \App\Model\Entity\XservCliente get(mixed $primaryKey, array|string $finder = 'all', \Psr\SimpleCache\CacheInterface|string|null $cache = null, \Closure|string|null $cacheKey = null, mixed ...$args)
 * @method \App\Model\Entity\XservCliente findOrCreate($search, ?callable $callback = null, array $options = [])
 * @method \App\Model\Entity\XservCliente patchEntity(\Cake\Datasource\EntityInterface $entity, array $data, array $options = [])
 * @method array<\App\Model\Entity\XservCliente> patchEntities(iterable $entities, array $data, array $options = [])
 * @method \App\Model\Entity\XservCliente|false save(\Cake\Datasource\EntityInterface $entity, array $options = [])
 * @method \App\Model\Entity\XservCliente saveOrFail(\Cake\Datasource\EntityInterface $entity, array $options = [])
 * @method iterable<\App\Model\Entity\XservCliente>|\Cake\Datasource\ResultSetInterface<\App\Model\Entity\XservCliente>|false saveMany(iterable $entities, array $options = [])
 * @method iterable<\App\Model\Entity\XservCliente>|\Cake\Datasource\ResultSetInterface<\App\Model\Entity\XservCliente> saveManyOrFail(iterable $entities, array $options = [])
 * @method iterable<\App\Model\Entity\XservCliente>|\Cake\Datasource\ResultSetInterface<\App\Model\Entity\XservCliente>|false deleteMany(iterable $entities, array $options = [])
 * @method iterable<\App\Model\Entity\XservCliente>|\Cake\Datasource\ResultSetInterface<\App\Model\Entity\XservCliente> deleteManyOrFail(iterable $entities, array $options = [])
 */
class XservClientesTable extends Table
{
    /**
     * Initialize method
     *
     * @param array<string, mixed> $config The configuration for the Table.
     * @return void
     */
    public function initialize(array $config): void
    {
        parent::initialize($config);

        $this->setTable('xserv_clientes');
        $this->setDisplayField('id');
        $this->setPrimaryKey('id');

        $this->belongsTo('XservUsuarios', [
            'foreignKey' => 'usuario_id',
            'joinType' => 'LEFT',
            'propertyName' => 'usuario'
        ]);
    }

    /**
     * Default validation rules.
     *
     * @param \Cake\Validation\Validator $validator Validator instance.
     * @return \Cake\Validation\Validator
     */
    public function validationDefault(Validator $validator): Validator
    {
        $validator
            ->integer('usuario_id')
            ->allowEmptyString('usuario_id');

        $validator
            ->scalar('identificacion_fiscal')
            ->maxLength('identificacion_fiscal', 50)
            ->allowEmptyString('identificacion_fiscal');

        $validator
            ->scalar('direccion_facturacion')
            ->allowEmptyString('direccion_facturacion');

        $validator
            ->scalar('idioma_preferido')
            ->allowEmptyString('idioma_preferido');

        $validator
            ->dateTime('created_at')
            ->allowEmptyDateTime('created_at');

        $validator
            ->dateTime('updated_at')
            ->allowEmptyDateTime('updated_at');

        return $validator;
    }

    /**
     * Devuelve el cliente vinculado a un usuario y lo crea si no existe.
     *
     * Los usuarios que se registran desde /signup no tienen fila en
     * xserv_clientes, y sin ella no pueden reservar ni ver sus reservas.
     *
     * @param int $usuarioId ID del usuario autenticado.
     * @return \App\Model\Entity\XservCliente|null
     */
    public function findOrCreateForUsuario(int $usuarioId): ?\App\Model\Entity\XservCliente
    {
        $cliente = $this->find()->where(['usuario_id' => $usuarioId])->first();
        if ($cliente) {
            return $cliente;
        }

        $cliente = $this->newEntity([
            'usuario_id' => $usuarioId,
            'identificacion_fiscal' => '',
            'direccion_facturacion' => '',
            'idioma_preferido' => 'es',
        ]);

        return $this->save($cliente) ?: null;
    }
}
