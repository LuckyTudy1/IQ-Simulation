/**
 * The kinds of food the shop is consistently associated with.
 *
 * This is a description of what Passfield Stores generally does, NOT a menu.
 * There are no prices and no promise that any given item is available today —
 * the site says plainly that the selection changes and points people at
 * Facebook or the telephone.
 *
 * Nothing here claims a supplier, an ingredient origin, or that an item is
 * homemade, because none of that has been verified.
 */

export interface FoodGroup {
  readonly name: string;
  readonly note: string;
}

export const foodGroups: readonly FoodGroup[] = [
  {
    name: 'Breakfast rolls',
    note: 'Bacon rolls and filled baps — the reason a lot of people stop here.',
  },
  {
    name: 'Fresh sandwiches',
    note: 'Freshly filled and ready to take away.',
  },
  {
    name: 'Baguettes and filled rolls',
    note: 'Something more substantial when a sandwich will not do it.',
  },
  {
    name: 'Hot food',
    note: 'Hot choices to eat now or take with you.',
  },
  {
    name: 'Salads and deli sides',
    note: 'Lighter things from the counter.',
  },
  {
    name: 'Cakes and sweet treats',
    note: 'Cakes and cheesecakes for afterwards.',
  },
  {
    name: 'Coffee and cold drinks',
    note: 'Coffee on the way to work, and cold drinks for later.',
  },
];
