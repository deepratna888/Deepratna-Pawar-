'use strict';
var mysql = require('mysql');
var config = require('../config');
var pool = mysql.createPool(config.mysql);
exports.exec = function(query, params, callback) {
  if (!query) {
    callback(true);
  }
  pool.getConnection(function(err, connection) {
    if(err) { console.log(err); callback(true); return; }
    var q = connection.query(query, params, function(err, results) {
      connection.release();
      if(err) { console.log(err); callback(true); return; }
      callback(false, results);
    });
    console.log("Query: ",q.sql);
  });
};
