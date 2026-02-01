import {
  inputCloseUsername,
  inputClosePin,
  btnClose,
  containerApp,
} from '../utils/elements.js';
import { accounts } from '../utils/data.js';
import { currentAccount } from '../script.js';

import type { Account } from '../types/Account.js';

export const closeAccount = (): void => {
  btnClose.addEventListener('click', (e: Event) => {
    e.preventDefault();

    if (
      inputCloseUsername.value === currentAccount.username &&
      Number(inputClosePin.value) === currentAccount.pin
    ) {
      const index = accounts.findIndex(
        (account: Account) => account.username === currentAccount.username
      );
      console.log('Close this account:', index, [...accounts]);
      accounts.splice(index, 1);
      console.log('remaining accounts -', accounts);
      containerApp.style.opacity = 0;
    } else {
      alert('incorrect details entered');
    }
    inputCloseUsername.value = inputClosePin.value = '';
  });
};
