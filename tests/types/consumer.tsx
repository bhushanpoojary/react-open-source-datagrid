import { DataGrid, VirtualScroller, DateEditor, QuickChart } from 'react-open-source-grid';
import type { Column, Row } from 'react-open-source-grid';
import { DataGrid as AssetsDataGrid } from 'react-open-source-grid/dist/assets/index.js';
import type { Column as DeepColumn } from 'react-open-source-grid/dist/assets/components/DataGrid/types.js';

const columns: Column[] = [{ field: 'id', headerName: 'ID' }];
const rows: Row[] = [{ id: 1 }];
const deepColumn: DeepColumn = columns[0];

export const grid = <DataGrid columns={columns} rows={rows} />;
export const exportsToCheck = [VirtualScroller, DateEditor, QuickChart, AssetsDataGrid, deepColumn];
