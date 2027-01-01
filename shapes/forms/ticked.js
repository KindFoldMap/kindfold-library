// A tick in front of the name: set when the field that `tick` names says something.
function draw(box, look) { return { w: 0, h: 0, front: { w: look.T * 1.35, marks: [look.tick(0, 0, look.told(box.data[box.draw.tick]), look.T, { shows: box.draw.tick })] } }; }
