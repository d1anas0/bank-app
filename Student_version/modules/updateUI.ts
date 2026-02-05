import {
  calculateDisplayBalance,
  calcDisplaySummaries,
} from '../utils/calculations.js';
import { displayTransactions } from './displayTransactions.js';


import type { Account } from '../types/Account.js';

export const updateUI = (currentAccount: Account): void => {
  calculateDisplayBalance(currentAccount);
  calcDisplaySummaries(currentAccount);
  displayTransactions(currentAccount.movements);
};
