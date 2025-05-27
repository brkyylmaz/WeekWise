const event_listeners = {};
let uid = -1;

const rem_event = (event_name = '', listener_uid = -1) => {
  const listener_i = event_listeners[event_name].findIndex(
    (obj) => obj.uid == listener_uid
  );
  if (listener_i < 0) return;
  event_listeners[event_name].splice(listener_i, 1);
};

const add_event = (
  event_name = '',
  event_listener = () => {},
  is_once = false
) => {
  if (!event_listeners[event_name]) {
    event_listeners[event_name] = [];
  }
  let current_uid = ++uid;
  event_listeners[event_name].push({
    uid: current_uid,
    event_listener,
    is_once,
  });
  return () => {
    rem_event(event_name, current_uid);
  };
};

const dispatch_event = (event_name = '', payload) => {
  const listeners = event_listeners[event_name];
  const once_listeners = [];
  if (!listeners) return;
  for (let i = 0; i < listeners.length; i++) {
    if (listeners[i]['is_once']) {
      once_listeners.push(listeners[i].uid);
    }
    listeners[i].event_listener(payload);
  }
  for (let i = 0; i < once_listeners.length; i++) {
    rem_event(event_name, once_listeners[i]);
  }
};

/**
 * Event gonderme ve alma modulu
 * @namespace
 */
const event_bus = {
  /**
   * Yeni event dinleyici ekle
   *
   * @function
   * @name on
   * @memberof event_bus
   *
   * @param {string} event_name - dinlenilecek event ismi
   * @param {Function} event_listener - dinleyici event fonksiyonu
   *
   * @returns {Function} - event temizlik fonksiyonu
   */
  on: (event_name = '', event_listener = () => {}) =>
    add_event(event_name, event_listener, false),

  /**
   * Tek seferlik event dinleyici ekle
   *
   * @function
   * @name once
   * @memberof event_bus
   *
   * @param {string} event_name - dinlenilecek event ismi
   * @param {Function} event_listener - dinleyici event fonksiyonu
   *
   * @returns {Function} - event temizlik fonksiyonu
   */
  once: (event_name = '', event_listener = () => {}) =>
    add_event(event_name, event_listener, true),

  /**
   * Event gonder
   *
   * @function
   * @name dispatch
   * @memberof event_bus
   *
   * @param {string} event_name - gonderilecek event ismi
   * @param {any} payload - eventle gonderilecek veri
   *
   * @returns {never}
   */
  dispatch: (event_name = '', payload) => {
    dispatch_event(event_name, payload);
  },
};

export default event_bus;
