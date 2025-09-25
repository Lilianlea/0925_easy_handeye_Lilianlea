
"use strict";

let SetRemoteLoggerLevel = require('./SetRemoteLoggerLevel.js')
let StartMotion = require('./StartMotion.js')
let GetRobotInfo = require('./GetRobotInfo.js')
let SetDrivePower = require('./SetDrivePower.js')
let StopMotion = require('./StopMotion.js')
let CmdJointTrajectory = require('./CmdJointTrajectory.js')

module.exports = {
  SetRemoteLoggerLevel: SetRemoteLoggerLevel,
  StartMotion: StartMotion,
  GetRobotInfo: GetRobotInfo,
  SetDrivePower: SetDrivePower,
  StopMotion: StopMotion,
  CmdJointTrajectory: CmdJointTrajectory,
};
