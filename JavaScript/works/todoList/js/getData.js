const getData = (url) => fetch(url).then((res) => res.ok && res.json());
export { getData };
