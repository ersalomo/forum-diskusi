import { showLoading, hideLoading } from 'react-redux-loading-bar';
import api from '../../utils/api';

const ActionType = {
  RECEIVE_USERS: 'RECEIVE_USERS',
};

function receiveUsersActionCreator(users) {
  return { type: ActionType.RECEIVE_USERS, payload: { users } };
}

function asyncRegisterUser({ name, email, password }) {
  return async (dispatch) => {
    dispatch(showLoading());
    let success = false;
    try {
      await api.register({ name, email, password });
      success = true;
    } catch (error) {
      alert(error.message);
    }
    dispatch(hideLoading());
    return success;
  };
}

export { ActionType, receiveUsersActionCreator, asyncRegisterUser };
