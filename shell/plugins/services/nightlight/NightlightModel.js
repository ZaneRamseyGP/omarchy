// Temperatures below the identity point count as night light. Keep in sync
// with bin/omarchy-toggle-nightlight, which applies the same threshold.
var IDENTITY_TEMPERATURE = 6000

function temperatureFromOutput(output) {
  var match = String(output === undefined || output === null ? "" : output).match(/[0-9]+/)
  return match ? Number(match[0]) : null
}

function isNightlight(temperature) {
  return temperature !== null && temperature !== undefined && temperature < IDENTITY_TEMPERATURE
}

// Only probe when hyprsunset could have switched profiles. Ignore the
// commented example in Omarchy's default configuration.
function profileMinutes(config) {
  var minutes = []
  var lines = config.split("\n")
  for (var i = 0; i < lines.length; i++) {
    var match = lines[i].match(/^\s*time\s*=\s*([01]?\d|2[0-3]):([0-5]\d)\s*(?:#.*)?$/)
    if (match) minutes.push(Number(match[1]) * 60 + Number(match[2]))
  }
  return minutes
}

if (typeof module !== "undefined") {
  module.exports = {
    IDENTITY_TEMPERATURE: IDENTITY_TEMPERATURE,
    temperatureFromOutput: temperatureFromOutput,
    profileMinutes: profileMinutes,
    isNightlight: isNightlight
  }
}
