export const isTokenExists = (): boolean => {
  return Boolean(localStorage.getItem('accessToken'));
};
