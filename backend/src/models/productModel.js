const pool = require('../config/db');

const productModel = {

    // Listar productos.
    async getAll({ categoryId, isActive = true } = {}) {
        let query = `
            SELECT p.*, c.name AS category_name
            FROM products p
            LEFT JOIN categories c ON p.category_id = c.id
        `;

        const params = [];
        const conditions = [];

        if (isActive) {
            conditions.push(`p.is_active = $${params.length + 1}`);
            params.push(isActive);
        }

        if (categoryId) {
            conditions.push(`p.category_id = $${params.length + 1}`);
            params.push(categoryId);
        }

        if (conditions.length > 0) {
            query += ' WHERE ' + conditions.join(' AND ');
        }

        query += ' ORDER BY p.created_at DESC';

        const result = await pool.query(query, params);

        return result.rows;
    },

    // Obtener producto por ID.
    async getById(id) {
        const result = await pool.query(
            `SELECT p.*, c.name AS category_name
             FROM products p
             LEFT JOIN categories c ON p.category_id = c.id
             WHERE p.id = $1`, [id]
        );

        return result.rows[0] || null;
    },

    // Crear producto.
    async create({
        name,
        description,
        price,
        stock,
        category_id,
        image_url,
        color,
        brand,
        code,
        regular_price,
        usage_context,
        min_stock,
        max_stock
    }) {
        const campos = [
            'name',
            'description',
            'price',
            'stock',
            'category_id',
            'image_url',
            'color',
            'brand',
            'code',
            'regular_price'
        ];

        const valores = [
            name,
            description,
            price,
            stock,
            category_id,
            image_url,
            color,
            brand,
            code,
            regular_price
        ];

        if (usage_context !== undefined) {
            campos.push('usage_context');
            valores.push(usage_context);
        }

        for (const [campo, valor] of Object.entries({
            min_stock, max_stock
        })) {
            if (valor !== undefined) {
                campos.push(campo);
                valores.push(valor);
            }
        }

        const parametros = valores.map(
            (_, i) => '$' + (i + 1)
        );

        const result = await pool.query(
            'INSERT INTO products (' +
            campos.join(', ') +
            ') VALUES (' +
            parametros.join(', ') +
            ') RETURNING *',
            valores
        );

        return result.rows[0];
    },

    // Actualizar producto.
    async update(id, updates) {
        const fields = [];
        const values = [];
        let paramIndex = 1;

        const allowedFields = [
            'name',
            'description',
            'price',
            'stock',
            'category_id',
            'image_url',
            'color',
            'brand',
            'is_active',
            'code',
            'regular_price',
            'usage_context',
            'min_stock',
            'max_stock'
        ];

        for (const [key, value] of Object.entries(updates)) {
            if (allowedFields.includes(key)) {
                fields.push(`${key} = $${paramIndex}`);
                values.push(value);
                paramIndex++;
            }
        }

        if (fields.length === 0) {
            return null;
        }

        fields.push('updated_at = CURRENT_TIMESTAMP');
        values.push(id);

        const query = `
            UPDATE products
            SET ${fields.join(', ')}
            WHERE id = $${paramIndex}
            AND (to_jsonb(products) ->> 'catalog_archived')
                IS DISTINCT FROM 'true'
            RETURNING *
        `;

        const result = await pool.query(query, values);

        return result.rows[0] || null;
    },

    // Eliminación lógica del producto.
    async delete(id) {
        const result = await pool.query(
            `UPDATE products
             SET is_active = false,
                 updated_at = CURRENT_TIMESTAMP
             WHERE id = $1
             AND is_active = true
             AND (to_jsonb(products) ->> 'catalog_archived')
                 IS DISTINCT FROM 'true'
             RETURNING *`, [id]
        );

        return result.rows[0] || null;
    }
};

module.exports = productModel;