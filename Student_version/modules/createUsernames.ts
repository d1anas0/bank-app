import { accounts } from '../utils/data.js';

import type { Account } from '../types/Account.js'


export const createUsernames = (): void => {
  // usernames = initials only, in lower case
  const usernames = accounts.forEach((account: Account) => {
    account.username = account.owner
      .toLowerCase()
      .split(' ')
      .map(name => name[0])
      .join('');
  });
  return usernames;
};
