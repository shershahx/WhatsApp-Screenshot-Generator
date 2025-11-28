import { useReducer } from 'react';
import { OS_TYPES, THEME_TYPES, MESSAGE_STATUS } from '../types/constants';

// Initial state
const initialState = {
  os: OS_TYPES.IOS,
  theme: THEME_TYPES.LIGHT,
  header: {
    name: 'John Doe',
    avatarUrl: null,
    status: 'Online'
  },
  statusBar: {
    time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }),
    battery: 87,
    wifi: true,
    signal: 4
  },
  messages: [],
  backgroundImage: null,
  currentMessage: ''
};

// Action types
const ACTIONS = {
  SET_OS: 'SET_OS',
  SET_THEME: 'SET_THEME',
  UPDATE_HEADER: 'UPDATE_HEADER',
  UPDATE_STATUS_BAR: 'UPDATE_STATUS_BAR',
  ADD_MESSAGE: 'ADD_MESSAGE',
  DELETE_MESSAGE: 'DELETE_MESSAGE',
  EDIT_MESSAGE: 'EDIT_MESSAGE',
  SET_BACKGROUND: 'SET_BACKGROUND',
  SET_CURRENT_MESSAGE: 'SET_CURRENT_MESSAGE',
  RESET_CHAT: 'RESET_CHAT'
};

// Reducer function
function chatReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_OS:
      return { ...state, os: action.payload };
    
    case ACTIONS.SET_THEME:
      return { ...state, theme: action.payload };
    
    case ACTIONS.UPDATE_HEADER:
      return { 
        ...state, 
        header: { ...state.header, ...action.payload } 
      };
    
    case ACTIONS.UPDATE_STATUS_BAR:
      return { 
        ...state, 
        statusBar: { ...state.statusBar, ...action.payload } 
      };
    
    case ACTIONS.ADD_MESSAGE:
      const isFirstInSequence = state.messages.length === 0 || 
        state.messages[state.messages.length - 1].type !== action.payload.type;
      
      const newMessage = {
        id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        text: action.payload.text,
        type: action.payload.type,
        timestamp: new Date().toLocaleTimeString('en-US', { 
          hour: 'numeric', 
          minute: '2-digit', 
          hour12: true 
        }),
        status: MESSAGE_STATUS.READ,
        isFirstInSequence
      };
      
      return { 
        ...state, 
        messages: [...state.messages, newMessage],
        currentMessage: ''
      };
    
    case ACTIONS.DELETE_MESSAGE:
      const filteredMessages = state.messages.filter(msg => msg.id !== action.payload);
      // Recalculate isFirstInSequence for remaining messages
      const updatedMessages = filteredMessages.map((msg, index) => ({
        ...msg,
        isFirstInSequence: index === 0 || filteredMessages[index - 1].type !== msg.type
      }));
      return { ...state, messages: updatedMessages };
    
    case ACTIONS.EDIT_MESSAGE:
      return {
        ...state,
        messages: state.messages.map(msg =>
          msg.id === action.payload.id
            ? { ...msg, ...action.payload.updates }
            : msg
        )
      };
    
    case ACTIONS.SET_BACKGROUND:
      return { ...state, backgroundImage: action.payload };
    
    case ACTIONS.SET_CURRENT_MESSAGE:
      return { ...state, currentMessage: action.payload };
    
    case ACTIONS.RESET_CHAT:
      return { 
        ...state, 
        messages: [],
        currentMessage: '' 
      };
    
    default:
      return state;
  }
}

// Custom hook
export function useChatGenerator() {
  const [state, dispatch] = useReducer(chatReducer, initialState);

  const actions = {
    setOS: (os) => dispatch({ type: ACTIONS.SET_OS, payload: os }),
    setTheme: (theme) => dispatch({ type: ACTIONS.SET_THEME, payload: theme }),
    updateHeader: (data) => dispatch({ type: ACTIONS.UPDATE_HEADER, payload: data }),
    updateStatusBar: (data) => dispatch({ type: ACTIONS.UPDATE_STATUS_BAR, payload: data }),
    addMessage: (text, type) => dispatch({ type: ACTIONS.ADD_MESSAGE, payload: { text, type } }),
    deleteMessage: (id) => dispatch({ type: ACTIONS.DELETE_MESSAGE, payload: id }),
    editMessage: (id, updates) => dispatch({ type: ACTIONS.EDIT_MESSAGE, payload: { id, updates } }),
    setBackground: (imageUrl) => dispatch({ type: ACTIONS.SET_BACKGROUND, payload: imageUrl }),
    setCurrentMessage: (text) => dispatch({ type: ACTIONS.SET_CURRENT_MESSAGE, payload: text }),
    resetChat: () => dispatch({ type: ACTIONS.RESET_CHAT })
  };

  return [state, actions];
}
