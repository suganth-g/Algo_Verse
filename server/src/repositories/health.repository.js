import { checkDatabaseHealth } from '../services/database.service.js';

export async function getDatabaseReadiness() {
  return checkDatabaseHealth();
}
