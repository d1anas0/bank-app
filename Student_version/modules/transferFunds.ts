import { accounts } from '../utils/data.js';
import { updateUI } from './updateUI.js';
import {
  btnTransfer,
  inputTransferAmount,
  inputTransferTo,
} from '../utils/elements.js';
import { currentAccount } from '../script.js';

import type { Account } from '../types/Account.js'

export const transferFunds = (): void => {
  btnTransfer.addEventListener('click', (e: Event) => {
    e.preventDefault();

    const recipient = accounts.find(
      (account: Account) => inputTransferTo.value === account.username
    );

    if (recipient !== undefined && currentAccount !== undefined) {
      let currentAccountTransactions = currentAccount.movements;
      let receiverAccountTransactions = recipient.movements;
      const transferAmount = Number(inputTransferAmount.value);

      const senderBalance = currentAccount.balance ?? 0; // check needed because balance is an optional property, computed by calculateDisplayBalance()

      const meetsTransferCriteria =
        senderBalance >= transferAmount && // sender must have enough money in the account
        transferAmount > 0 && // must be transferring 1 or more dollars
        recipient.username !== currentAccount.username; // must not be transferring to themselves

      if (meetsTransferCriteria) {
        currentAccountTransactions.push(-transferAmount);
        console.log('transactions - sender', currentAccountTransactions);
        receiverAccountTransactions.push(transferAmount);
        console.log('transactions - receiver', receiverAccountTransactions);

        updateUI(currentAccount);
      } else {
        console.log('Please check your inputs and try again');
      }

      inputTransferTo.value = '';
      inputTransferAmount.value = '';
    } else {
      if (!currentAccount) console.log('You must be logged in');
      else console.log('Recipient not found')
    };
  })
}

