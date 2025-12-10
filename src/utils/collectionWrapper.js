const { getCollection, toObjectId, formatDocument } = require("../config/mongoConfig");

const normalizeOptions = (options = {}) => {
    const limit = Number.parseInt(options.limit, 10);
    const skip = Number.parseInt(options.skip || options.offset, 10);

    return {
        limit: Number.isFinite(limit) ? limit : undefined,
        skip: Number.isFinite(skip) ? skip : undefined
    };
};

const findMany = async (collection, query = {}, options = {}) => {
    const { limit, skip } = normalizeOptions(options);
    const cursor = collection.find(query);

    if (limit !== undefined) {
        cursor.limit(limit);
    }
    if (skip !== undefined) {
        cursor.skip(skip);
    }

    const results = await cursor.toArray();
    return results.map(formatDocument);
};

const findOne = async (collection, query = {}) => {
    const doc = await collection.findOne(query);
    return formatDocument(doc);
};

const findById = async (collection, id) => {
    const objectId = toObjectId(id);
    if (!objectId) {
        return null;
    }
    const doc = await collection.findOne({ _id: objectId });
    return formatDocument(doc);
};

const insertOne = async (collection, data) => {
    const now = new Date();
    const payload = {
        ...data,
        createdAt: data.createdAt || now,
        updatedAt: data.updatedAt || now
    };

    const { insertedId } = await collection.insertOne(payload);
    return formatDocument({ ...payload, _id: insertedId });
};

const updateById = async (collection, id, updateData) => {
    const objectId = toObjectId(id);
    if (!objectId) {
        return null;
    }

    const { value } = await collection.findOneAndUpdate(
        { _id: objectId },
        { $set: updateData, $currentDate: { updatedAt: true } },
        {
            // Support both modern and older driver option names.
            returnDocument: "after",
            returnOriginal: false
        }
    );

    return formatDocument(value);
};

const deleteById = async (collection, id) => {
    const objectId = toObjectId(id);
    if (!objectId) {
        return null;
    }

    const { value } = await collection.findOneAndDelete({ _id: objectId });
    return value ? formatDocument(value) : null;
};

const countDocuments = async (collection, query = {}) => {
    return collection.countDocuments(query);
};

const wrapCollection = (name) => {
    const resolve = () => getCollection(name);

    return {
        find: (query = {}, options = {}) => findMany(resolve(), query, options),
        findOne: (query = {}) => findOne(resolve(), query),
        findById: (id) => findById(resolve(), id),
        insert: (data) => insertOne(resolve(), data),
        updateById: (id, data) => updateById(resolve(), id, data),
        deleteById: (id) => deleteById(resolve(), id),
        countDocuments: (query = {}) => countDocuments(resolve(), query),
        raw: () => resolve()
    };
};

module.exports = {
    wrapCollection,
    findMany,
    findOne,
    findById,
    insertOne,
    updateById,
    deleteById,
    countDocuments
};

