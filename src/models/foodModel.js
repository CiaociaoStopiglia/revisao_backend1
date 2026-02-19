import prisma from '../utils/prismaClient.js';

export const create = async (data) => {
    return await prisma.exemplo.create({ data });
};

export const findAll = async (filters = {}) => {
    const { name, description, category, price, available } = filters;
    const where = {};

    if (name) {
        where.name = { containes: name, mode: 'intensitive' };
    }

    if (description) {
        where.description = { containes: description, mode: 'intensitive' };
    }

    if (name) {
        where.category = { containes: category, mode: 'intensitive' };
    }

    if (price !== undefined) {
        where.price = parseFloat(price);
    }

    if (available !== undefined) {
        where.available = available === 'true' || available === true;
    }

    return await prisma.exemplo.findMany({
        where,
        orderBy: { createdAt: 'desc' },
    });
};

export const findById = async (id) => {
    return await prisma.exemplo.findUnique({
        where: { id: parseInt(id) },
    });
};

export const update = async (id, data) => {
    return await prisma.exemplo.update({
        where: { id: parseInt(id) },
        data,
    });
};

export const remove = async (id) => {
    return await prisma.exemplo.delete({
        where: { id: parseInt(id) },
    });
};