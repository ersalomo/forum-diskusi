import CategoryFilter from './CategoryFilter';

export default {
  title: 'Components/CategoryFilter',
  component: CategoryFilter,
  argTypes: { onSelect: { action: 'select' } },
  args: { categories: ['redux', 'react', 'perkenalan'], selected: '' },
};

export const NoneSelected = {};
export const Selected = { args: { selected: 'redux' } };
