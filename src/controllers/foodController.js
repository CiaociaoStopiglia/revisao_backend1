import * as model from '../models/foodModel.js';

export const getAll = async (req, res) => {
    try {
        const foods = await model.findAll(req.query);

        if (!foods || foods.length === 0) {
            return res.status(200).json({
                message: 'Nenhum registro encontrado.',
            });
        }

        res.json(foods);
    } catch (error) {
        console.error('Erro ao buscar:', error);
        res.status(500).json({ error: 'Erro ao buscar registros' });
    }
};

export const create = async (req, res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                error: 'Corpo da requisição vazio. Envie os dados do exemplo!',
            });
        }

        const { name, description, category, price, available } = req.body;

        if (!name) return res.status(400).json({ error: 'O campo name é obrigatório!' });
        if (!description) return res.status(400).json({ error: 'O campo description é obrigatório!' });
        if (!category) return res.status(400).json({ error: 'O campo category é obrigatório!' });
        if (!price) return res.status(400).json({ error: 'O campo price é obrigatório!' });
        if (!available === undefined) return res.status(400).json({ error: 'O campo available é obrigatório!' });


        const data = await model.create({
            name,
            description,
            category,
            available: available === 'true'  || available === true,
            price: parseFloat(price),
        });

        res.status(201).json({
            message: 'Registro cadastrado com sucesso!',
            data,
        });
    } catch (error) {
        console.error('Erro ao criar:', error);
        res.status(500).json({ error: 'Erro interno no servidor ao salvar o registro.' });
    }
};

export const getById = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) {
            return res.status(400).json({ error: 'O ID enviado não é um número válido.' });
        }

        const data = await model.findById(id);
        if (!data) {
            return res.status(404).json({ error: 'Registro não encontrado.' });
        }
        res.json({ data });
    } catch (error) {
        console.error('Erro ao buscar:', error);
        res.status(500).json({ error: 'Erro ao buscar registro' });
    }
};

export const update = async (req, res) => {
    try {
        const { id } = req.params;

        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                error: 'Corpo da requisição vazio. Envie os dados do exemplo!',
            });
        }

        if ( isNaN(id)) {
            return res.status(400).json({ error: 'ID inválido.' });
        }

        const exists = await model.findById(id);
        if (!exists) {
            return res.status(404).json({ error: `ID inválido`});
        }

        const { name, description, category, price, available } = req.body;

        if (!name) {
            return res.status(400).json({ error: 'o campo name é obrigatório!'})
        }
        if (!description) {
            return res.status(400).json({ error: 'o campo description é obrigatório!'})
        }
        if (!category) {
            return res.status(400).json({ error: 'o campo category é obrigatório!'})
        }
        if (!price) {
            return res.status(400).json({ error: 'o campo price é obrigatório!'})
        }
        if (available === undefined) {
            return res.status(400).json({ error: 'o campo available é obrigatório!'})
        }

        const data = await model.update(id, {
            name,
            description,
            category,
            price: parseFloat(price),
            available: available === 'true' || available === true,
        });

        res.json({
            message: `O regristo "${data.name}" foi ataulizado.`,
            data
        });
    } catch (error) {
        console.error('Não foi possível atualizar', error);
        res.status(500).json({ error: 'Erro ao atualizar'});
    }
};

export const remove = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

        const exists = await model.findById(id);
        if (!exists) {
            return res.status(404).json({ error: 'Registro não encontrado para deletar.' });
        }

        await model.remove(id);
        res.json({
            message: `O registro "${exists.nome}" foi deletado com sucesso!`,
            deletado: exists,
        });
    } catch (error) {
        console.error('Erro ao deletar:', error);
        res.status(500).json({ error: 'Erro ao deletar registro' });
    }
};