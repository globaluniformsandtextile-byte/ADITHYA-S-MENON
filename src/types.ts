export type UserRole = 'USER' | 'WORKORDER' | 'ADMIN';

export interface User {
  userCode: string;
  username: string;
  password?: string;
  role: UserRole;
  location: string;
  restrictions?: string[]; // List of submodule IDs that are disabled
}

export interface WorkOrder {
  id: string;
  zone: 'KERALA' | 'TAMILNADU' | 'BANGLORE';
  workOrderNumber: string;
  style: string;
  sizeRange: string;
  quantity: number;
  color: string;
  createdAt: string;
}

export interface MaterialInspection {
  id: string;
  grn: string;
  billDate: string;
  checkingDate: string;
  items: {
    slNo: number;
    item: string;
    totalQuantity: number;
    pass: number;
    fail: number;
  }[];
  remark: string;
  userCode: string;
}

export interface CuttingQuality {
  id: string;
  zone: string;
  workOrderNumber: string;
  checkedQuantity: number;
  pass: number;
  fail: number;
  remarks: string;
  userCode: string;
}

export interface InlineQuality {
  id: string;
  zone: string;
  workOrderNumber: string;
  unit: string;
  defect: string;
  worker: string;
  machine: string;
  operation: string;
  size: string;
  cupSize: string;
  userCode: string;
}

export interface EndlineQuality {
  id: string;
  zone: string;
  unit: string;
  workOrderNumber: string;
  size: string;
  cupSize: string;
  lineNo: string;
  passCount: number;
  failCount: number;
  reworkCount: number;
  reworks: {
    defect: string;
    worker: string;
    operation: string;
    machine: string;
  }[];
  userCode: string;
  timestamp: string;
}

export interface AQLInspection {
  id: string;
  zone: string;
  unit: string;
  workOrderNumber: string;
  pcsToCheck: number;
  passQuantity: number;
  failedPcs: number;
  remarks: string;
  status: 'PASS' | 'FAIL';
  userCode: string;
}

export interface FinalAudit {
  id: string;
  zone: string;
  unit: string;
  workOrderNumber: string;
  totalPcsAudited: number;
  pass: number;
  rejected: number;
  remarks: string;
  userCode: string;
}
