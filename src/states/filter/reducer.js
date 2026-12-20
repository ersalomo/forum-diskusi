import { ActionType } from './action';

function categoryFilterReducer(category = '', action = {}) {
  switch (action.type) {
    case ActionType.SET_CATEGORY_FILTER:
      return action.payload.category;
    default:
      return category;
  }
}

export default categoryFilterReducer;
