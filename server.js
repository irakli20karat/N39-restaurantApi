const express = require('express');
const app = express();
const port = 4000;

let orders = [
    { id: 1, customer: 'გიორგი', item: 'ხაჭაპური', price: 15, status: 'Completed' },
    { id: 2, customer: 'ნინო', item: 'პიცა მარგარიტა', price: 25, status: 'Preparing' },
    { id: 3, customer: 'დათო', item: 'ცეზარი', price: 18, status: 'Pending' }
];

app.use(express.json());

app.get('/api/orders', async (req, res) => {
    try {
        res.status(200).json({
            status_code: 200,
            data: orders
        });
    } catch {
        res.status(500).json({
            status_code: 500
        });
    }
})

app.get('/api/orders/:id', async (req, res) => {
    try {
        let id = +req.params.id;
        let order = orders.find(o => o.id === id);

        if (order) {
            res.status(200).json({
                status_code: 200,
                data: order
            });
            return;
        }

        res.status(404).json({
            status_code: 404
        });
    } catch {
        res.status(500).json({
            status_code: 500
        });
    }
})

app.get('/api/orders/status/:statusName', async (req, res) => {
    try {
        let status = req.params.statusName;
        let order = orders.find(o => o.status === status);

        res.status(200).json({
            status_code: 200,
            data: order ?? []
        });

        return;
    } catch {
        res.status(500).json({
            status_code: 500
        });
    }
})

app.get('/api/revenue', async (req, res) => {
    try {
        let totalRevenue = 0;

        orders.filter(o => o.status === 'Completed').forEach((o) => {
            totalRevenue += o.price;
        });

        res.status(200).json({
            status_code: 200,
            data: { totalRevenue: totalRevenue }
        });
    } catch {
        res.status(500).json({
            status_code: 500
        });
    }
})

app.post('/api/orders', async (req, res) => {
    try {
        const { customer, item } = req.body;
        const price = +req.body.price;

        if (!customer || !item || isNaN(price)) {
            return res.status(400).json({ status_code: 400 });
        }

        const order = {
            id: Date.now(),
            customer,
            item,
            price,
            status: 'Pending'
        };

        orders.push(order);

        res.status(201).json({
            status_code: 201,
            data: order
        });
    } catch {
        res.status(500).json({ status_code: 500 });
    }
})

app.put('/api/orders/:id', async (req, res) => {
    try {
        const { customer, item, status } = req.body;
        const price = +req.body.price;
        let id = +req.params.id;

        if (!customer || !item || !status || isNaN(price) || isNaN(id)) {
            return res.status(400).json({ status_code: 400 });
        }

        let order = orders.find(o => o.id === id);

        order.customer = customer;
        order.item = item;
        order.price = price;
        order.status = status;

        res.status(201).json({
            status_code: 201,
            data: order
        });
    } catch {
        res.status(500).json({ status_code: 500 });
    }
})

app.patch('/api/orders/:id', async (req, res) => {
    try {
        const status = req.body.status;
        let id = +req.params.id;

        if (!status) {
            return res.status(400).json({
                status_code: 400,
                error: "სტატუსის ველი სავალდებულოა"
            });
        }

        let order = orders.find(o => o.id === id);

        if(!order) {
            return res.status(404).json({
                status_code: 404,
            });
        }

        order.status = status;

        res.status(201).json({
            status_code: 201,
            data: order
        });
    } catch {
        res.status(500).json({ status_code: 500 });
    }
})

app.delete('/api/orders/:id', async (req, res) => {
    try {
        let id = +req.params.id;
        let order = orders.find(o => o.id === id);

        if(!order) {
            return res.status(404).json({
                status_code: 404,
            });
        }

        orders = orders.filter(o => o.id != id);

        res.status(200).json({
            status_code: 200,
        });
    } catch {
        res.status(500).json({ status_code: 500 });
    }
})

app.listen(port, () => {
    console.log('Listening at port', port);
})