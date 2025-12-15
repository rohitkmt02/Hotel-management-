const { Property, Room, Review, User, sequelize } = require('../models');
const { Op } = require('sequelize');

exports.createProperty = async (req, res) => {
    try {
        const { name, description, address, latitude, longitude, host_id } = req.body;

        const point = { type: 'Point', coordinates: [longitude, latitude] };

        const property = await Property.create({
            name,
            description,
            address,
            host_id,
            location: point
        });

        res.status(201).json(property);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create property' });
    }
};

exports.searchProperties = async (req, res) => {
    try {
        const { lat, lng, radius = 10000 } = req.query; // radius in meters

        if (!lat || !lng) {
            return res.status(400).json({ error: 'Latitude and Longitude are required' });
        }

        const properties = await Property.findAll({
            where: sequelize.where(
                sequelize.fn('ST_Distance_Sphere',
                    sequelize.col('location'),
                    sequelize.fn('ST_GeomFromText', `POINT(${lng} ${lat})`)
                ),
                {
                    [Op.lte]: radius
                }
            ),
            include: [
                { model: Room },
                { model: Review }
            ]
        });

        res.json(properties);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to search properties' });
    }
};

exports.getPropertyDetails = async (req, res) => {
    try {
        const { id } = req.params;
        const property = await Property.findByPk(id, {
            include: [
                { model: Room },
                { model: Review, include: [{ model: User, attributes: ['name'] }] },
                { model: User, as: 'host', attributes: ['name', 'email'] }
            ]
        });

        if (!property) return res.status(404).json({ error: 'Property not found' });

        res.json(property);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch property details' });
    }
};
exports.getAllProperties = async (req, res) => {
    try {
        const properties = await Property.findAll({ attributes: ['id', 'name'] });
        res.json(properties);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch properties' });
    }
};
