let items = [
    { id: 1, name: "iPhone 15 Pro", description: "Apple iPhone 256GB" },
    { id: 2, name: "MacBook Pro", description: "16-inch M3 Chip" },
    { id: 3, name: "Sony Headphones", description: "WH-1000XM5" }
];

exports.getAllItems = (req, res) => {
    res.json({ success: true, data: items });
};

exports.getItemById = (req, res) => {
    const id = parseInt(req.params.id);
    const item = items.find(i => i.id === id);
    if (item) {
        res.json({ success: true, data: item });
    } else {
        res.status(404).json({ success: false, message: "Item not found" });
    }
};

exports.createItem = (req, res) => {
    const { name, description } = req.body;
    if (!name || !description) {
        return res.status(400).json({ success: false, message: "Name and description required" });
    }
    const newItem = {
        id: items.length + 1,
        name,
        description
    };
    items.push(newItem);
    res.status(201).json({ success: true, data: newItem });
};

exports.updateItem = (req, res) => {
    const id = parseInt(req.params.id);
    const { name, description } = req.body;
    const index = items.findIndex(i => i.id === id);
    if (index === -1) {
        return res.status(404).json({ success: false, message: "Item not found" });
    }
    items[index] = { id, name, description };
    res.json({ success: true, data: items[index] });
};

exports.deleteItem = (req, res) => {
    const id = parseInt(req.params.id);
    const index = items.findIndex(i => i.id === id);
    if (index === -1) {
        return res.status(404).json({ success: false, message: "Item not found" });
    }
    const deleted = items[index];
    items.splice(index, 1);
    res.json({ success: true, message: `Item ${id} deleted`, data: deleted });
};