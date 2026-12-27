cat helpers_old.js chars.js s0.js s1.js s2.js s3.js s4.js s5.js > scenes.js && printf '%s' "$(cat tail.js)" >> scenes.js
cat head.html top.js common.js deco.js base.js scenes.js > index.html
