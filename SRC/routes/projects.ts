import { Router } from 'express'; 
import { projectsController } from '../controllers/projects.controller'; 
  
const router = Router(); 

/**
 * @openapi
 * /api/projects:
 *   get:
 *     tags: [Proyectos]
 *     summary: Listar todos los proyectos
 *     responses:
 *       200:
 *         description: Lista de proyectos
 *   post:
 *     tags: [Proyectos]
 *     summary: Crear un nuevo proyecto
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateProjectDto'
 *     responses:
 *       201:
 *         description: Proyecto creado
 *       400:
 *         description: Datos inválidos o ownerId no existe
 */
router.get('/',       projectsController.getAll); 
router.post('/',      projectsController.create); 

/**
 * @openapi
 * /api/projects/{id}:
 *   get:
 *     tags: [Proyectos]
 *     summary: Obtener un proyecto por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Proyecto encontrado
 *       404:
 *         description: Proyecto no encontrado
 *   put:
 *     tags: [Proyectos]
 *     summary: Actualizar un proyecto
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateProjectDto'
 *     responses:
 *       200:
 *         description: Proyecto actualizado
 *       404:
 *         description: Proyecto no encontrado
 *   delete:
 *     tags: [Proyectos]
 *     summary: Eliminar un proyecto
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Proyecto eliminado
 *       404:
 *         description: Proyecto no encontrado
 */
router.get('/:id',    projectsController.getById); 
router.put('/:id',    projectsController.update); 
router.delete('/:id', projectsController.remove); 
  
export default router;