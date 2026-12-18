
const categoriaModel = require('../models/categoria.model');

const obtenerCategorias = async (req, res) => {
    try {
        const categorias = await categoriaModel.obtenerCategorias();

        res.status(200).json({
            success: true,
            message: 'Categorías obtenidas correctamente',
            data: categorias
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener las categorías',
            error: error.message
        });
    }
};

const obtenerCategoriaPorId = async (req, res) => {
    try {
        const { id } = req.params;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                success: false,
                message: 'ID de categoría inválido'
            });
        }

        const categoria = await categoriaModel.obtenerCategoriaPorId(id);

        if (!categoria) {
            return res.status(404).json({
                success: false,
                message: 'Categoría no encontrada'
            });
        }

        res.status(200).json({
            success: true,
            data: categoria
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al consultar la categoría',
            error: error.message
        });
    }
};

const crearCategoria = async (req, res) => {
    try {
        const { nombre, descripcion } = req.body;

        if (!nombre || !nombre.trim()) {
            return res.status(400).json({
                success: false,
                message: 'El nombre de la categoría es obligatorio'
            });
        }

        if (nombre.trim().length > 100) {
            return res.status(400).json({
                success: false,
                message: 'El nombre no puede superar los 100 caracteres'
            });
        }

        const nuevaCategoria = await categoriaModel.crearCategoria({
            nombre: nombre.trim(),
            descripcion: descripcion?.trim() || ''
        });

        res.status(201).json({
            success: true,
            message: 'Categoría creada correctamente',
            data: nuevaCategoria
        });

    } catch (error) {
        if (error.code === '23505') {
            return res.status(409).json({
                success: false,
                message: 'Ya existe una categoría con ese nombre'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Error al crear la categoría',
            error: error.message
        });
    }
};

const actualizarCategoria = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, descripcion } = req.body;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                success: false,
                message: 'ID de categoría inválido'
            });
        }

        if (!nombre || !nombre.trim()) {
            return res.status(400).json({
                success: false,
                message: 'El nombre es obligatorio'
            });
        }

        if (nombre.trim().length > 100) {
            return res.status(400).json({
                success: false,
                message: 'El nombre no puede superar los 100 caracteres'
            });
        }

        const categoriaActualizada = await categoriaModel.actualizarCategoria(
            id,
            {
                nombre: nombre.trim(),
                descripcion: descripcion?.trim() || ''
            }
        );

        if (!categoriaActualizada) {
            return res.status(404).json({
                success: false,
                message: 'Categoría no encontrada'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Categoría actualizada correctamente',
            data: categoriaActualizada
        });

    } catch (error) {
        if (error.code === '23505') {
            return res.status(409).json({
                success: false,
                message: 'Ya existe una categoría con ese nombre'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Error al actualizar la categoría',
            error: error.message
        });
    }
};

const eliminarCategoria = async (req, res) => {
    try {
        const { id } = req.params;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                success: false,
                message: 'ID de categoría inválido'
            });
        }

        const categoriaEliminada = await categoriaModel.eliminarCategoria(id);

        if (!categoriaEliminada) {
            return res.status(404).json({
                success: false,
                message: 'Categoría no encontrada'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Categoría eliminada correctamente',
            data: categoriaEliminada
        });

    } catch (error) {
        if (error.code === '23503') {
            return res.status(409).json({
                success: false,
                message: 'No se puede eliminar: existen productos asociados a esta categoría'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Error al eliminar la categoría',
            error: error.message
        });
    }
};

module.exports = {
    obtenerCategorias,
    obtenerCategoriaPorId,
    crearCategoria,
    actualizarCategoria,
    eliminarCategoria
};
