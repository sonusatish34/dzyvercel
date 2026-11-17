var ENVIRONMENT = '';
var APP_URL = '';
var USER_PHONE_NUMBER = '';

var hostname = window.location.hostname;
console.log(hostname);

//if (hostname.includes('admin.dozzy.com')) {
if (hostname.includes('admin.dozzy.com') && !hostname.includes('dev-admin.')) {
    ENVIRONMENT = 'app';
    APP_URL = 'https://api.dozzy.com';
} else {
    ENVIRONMENT = 'beta';
    APP_URL = 'https://dev.dozzy.com';
}