import { Router } from 'express';
import client from './redisClient';
import logger from './logger';

const router = Router();


/**
 * @swagger
 * components:
 *   schemas:
 *     Item:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *         data:
 *           type: object
 */

/**
 * @swagger
 * /api/items/{id}:
 *   get:
 *     summary: Get an item by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The item ID
 *     responses:
 *       200:
 *         description: The item data
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Item'
 *       404:
 *         description: Item not found
 */
router.get('/items/:id', async (req, res) => {
    const { id } = req.params;
    logger.log(`Fetching item with ID: ${id}`);
    const item = await client.get(id);
    if (item) {
        res.json(JSON.parse(item));
    } else {
        res.status(404).send('Item not found');
    }
});

/**
 * @swagger
 * /api/items:
 *   post:
 *     summary: Create a new item
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Item'
 *     responses:
 *       201:
 *         description: The created item ID
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 */
router.post('/items', async (req, res) => {
    const id = new Date().getTime().toString();
    const item = req.body;
    logger.log(`Creating item with ID: ${id}`);
    await client.set(id, JSON.stringify(item));
    res.status(201).json({ id });
});

/**
 * @swagger
 * /api/items/{id}:
 *   put:
 *     summary: Update an item by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The item ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Item'
 *     responses:
 *       200:
 *         description: Item updated
 */
router.put('/items/:id', async (req, res) => {
    const { id } = req.params;
    const item = req.body;
    logger.log(`Updating item with ID: ${id}`);
    await client.set(id, JSON.stringify(item));
    res.status(200).send('Item updated');
});

/**
 * @swagger
 * /api/items/{id}:
 *   delete:
 *     summary: Delete an item by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The item ID
 *     responses:
 *       204:
 *         description: Item deleted
 */
router.delete('/items/:id', async (req, res) => {
    const { id } = req.params;
    logger.log(`Deleting item with ID: ${id}`);
    await client.del(id);
    res.status(204).send('Item deleted');
});

/**
 * @swagger
 * /api/health:
 *   get:
 *     summary: Health Check
 *     description: Returns the status of the API
 *     responses:
 *       200:
 *         description: API is up and running
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: UP
 */
router.get('/health', (req, res) => {
    logger.log('Health check endpoint called');
    res.status(200).json({ status: 'UP' });
});

export default router;