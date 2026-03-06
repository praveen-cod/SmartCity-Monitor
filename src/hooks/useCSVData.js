import { useState, useEffect, useCallback } from 'react';
import { loadCSV, normalizeRow, getLatestDate } from '../utils/dataUtils';
import { CSV_PATHS } from '../constants';

const cache = {};

export const useCSVData = (datasetType) => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchData = useCallback(async () => {
        if (!datasetType || datasetType === 'date') { setData([]); return; }

        if (cache[datasetType]) {
            setData(cache[datasetType]);
            return;
        }

        setLoading(true);
        setError(null);
        try {
            const path = CSV_PATHS[datasetType];
            const rawData = await loadCSV(path);
            const normalized = rawData.map((row) => normalizeRow(row, datasetType));
            cache[datasetType] = normalized;
            setData(normalized);
        } catch (err) {
            console.error(`Failed to load ${datasetType} CSV:`, err);
            setError(err.message);
            setData([]);
        } finally {
            setLoading(false);
        }
    }, [datasetType]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    return { data, loading, error, refetch: fetchData };
};

/**
 * Load all datasets at once (for overview / date mode)
 */
export const useAllDatasets = () => {
    const [allData, setAllData] = useState({ traffic: [], water: [], power: [], parking: [] });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchAll = async () => {
            setLoading(true);
            try {
                const types = ['traffic', 'water', 'power', 'parking'];
                const results = await Promise.all(
                    types.map(async (type) => {
                        if (cache[type]) return { type, data: cache[type] };
                        const raw = await loadCSV(CSV_PATHS[type]);
                        const normalized = raw.map((row) => normalizeRow(row, type));
                        cache[type] = normalized;
                        return { type, data: normalized };
                    })
                );
                const combined = {};
                results.forEach(({ type, data }) => { combined[type] = data; });
                setAllData(combined);
            } catch (err) {
                console.error('Failed to load all datasets:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchAll();
    }, []);

    return { allData, loading };
};
