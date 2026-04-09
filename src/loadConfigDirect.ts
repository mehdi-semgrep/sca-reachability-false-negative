const yaml = require('js-yaml');

function loadDirect(str: string) {
  yaml.load(str);
}
