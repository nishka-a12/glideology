/* ============================================================
   Glideology: extra features, all in one file
   - "Learn" page: elements guide + off-ice training
   - Customisable goals on the Progress page
   Add ONE line to index.html, just above </body>:
       <script src="features.js"></script>
   ============================================================ */
(function () {
  'use strict';
  if (window.__glideologyFeaturesLoaded) return;
  window.__glideologyFeaturesLoaded = true;

  var FS_URL = 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';
   
  // the browser tells us when the site can be installed; keep that event for later
  var deferredInstall = null;
  window.addEventListener('appinstalled', function () {
    var b = document.getElementById('gl-install-banner'); if (b) b.classList.remove('show');
  });
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredInstall = e;
    if (typeof window.__glInstallRefresh === 'function') window.__glInstallRefresh();
  });

  /* ---------------- small helpers ---------------- */
  function $(id) { return document.getElementById(id); }
  function esc(t) {
    return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function toast(msg) {
    if (typeof window.showToast === 'function') window.showToast(msg);
    else alert(msg);
  }
  function normEl(t) { return String(t == null ? '' : t).replace(/^[^A-Za-z]+/, '').trim().toLowerCase(); }

  /* ---------------- CONTENT: elements guide ---------------- */
  var ELEMENTS = [
    { name: 'Forward crossovers', cat: 'Skills', level: 'Beginner',
      what: 'Crossing one foot over the other as you skate around a curve. It is how you build speed and flow.',
      key: 'Push with the outside foot, cross it over, then lift the back foot and place it down again.',
      tip: 'Keep your knees soft and look where you are going, not at your skates.',
      mistake: 'Stiff knees, or leaning your whole body into the circle.' },
    { name: 'Three turn', cat: 'Skills', level: 'Beginner',
      what: 'A turn on one foot that changes you from skating forwards to backwards (or the other way). It leaves a small "3" on the ice.',
      key: 'Stay on one edge before and after the turn. The turn happens at the point of the "3".',
      tip: 'Keep your arms and shoulders calm and let the turn come from your hip and ankle.',
      mistake: 'Twisting the top half of your body early, which pulls you off the edge.' },
    { name: 'Mohawk', cat: 'Skills', level: 'Intermediate',
      what: 'A turn where you step from one foot to the other while changing from skating forwards to backwards.',
      key: 'Heels meet as you step, then you glide away on the new foot.',
      tip: 'Turn the stepping foot out so your heels meet cleanly.',
      mistake: 'Stepping too wide, or letting your free leg swing around.' },
    { name: 'Spiral', cat: 'Skills', level: 'Intermediate',
      what: 'A long glide on one edge with your free leg stretched behind you and held above hip height.',
      key: 'Strong core, long glide, and the free leg held high without twisting your hips open.',
      tip: 'Lift your chest and look up. Keep the skating knee soft so the glide stays smooth.',
      mistake: 'Letting the free leg drop, or opening the hips so the leg swings sideways.' },
    { name: 'Spread eagle', cat: 'Skills', level: 'Intermediate',
      what: 'Gliding with your heels together and toes turned out, each foot on its own edge, in a line or a circle.',
      key: 'The turnout comes from your hips, not your knees.',
      tip: 'Start with a very small turnout and build it slowly over weeks.',
      mistake: 'Forcing the turnout from the knees. Stop if you feel pain in your hips or knees.' },
    { name: 'Ina Bauer', cat: 'Skills', level: 'Intermediate',
      what: 'A graceful glide with your feet turned out on two separate tracks, one knee bent and your back arched.',
      key: 'Front knee bent, back leg long, and your upper body lifted.',
      tip: 'Practise it slowly, holding onto the boards at first.',
      mistake: 'Sitting back into the hips so the chest drops.' },

    { name: 'Waltz jump', cat: 'Jumps', level: 'Beginner',
      what: 'A half-turn jump. You take off going forwards from one foot and land going backwards on the other. It is usually the first jump skaters learn.',
      key: 'Swing the free leg up, jump, then land on the opposite foot on a back outside edge with your arms out.',
      tip: 'Hold a strong landing position for a count of three, with a soft knee and a long free leg.',
      mistake: 'Throwing yourself forwards instead of up.' },
    { name: 'Salchow', cat: 'Jumps', level: 'Intermediate',
      what: 'An edge jump with no toe pick. You take off from a back inside edge and land on the opposite foot on a back outside edge.',
      key: 'Hold the back inside edge, then swing the free leg through to lift you up.',
      tip: 'Keep your shoulders quiet until you leave the ice, so the rotation starts in the air.',
      mistake: 'Turning the shoulders early, or pushing off the toe pick.' },
    { name: 'Toe loop', cat: 'Jumps', level: 'Intermediate',
      what: 'A toe-assisted jump. You take off from a back outside edge, use the toe pick of your free foot to help lift you, and land on the same foot you took off from.',
      key: 'The toe pick helps you up. It does not push you forwards.',
      tip: 'Think "up", and keep your landing leg strong and bent.',
      mistake: 'Vaulting over the toe pick instead of jumping from the edge.' },
    { name: 'Loop', cat: 'Jumps', level: 'Intermediate',
      what: 'An edge jump with no toe pick. You take off from a back outside edge and land on the same foot, also on a back outside edge.',
      key: 'A deep, held edge, then a spring from your bent knee.',
      tip: 'Keep your arms and free leg in a steady position until you jump.',
      mistake: 'Starting to rotate before you have left the ice.' },
    { name: 'Flip', cat: 'Jumps', level: 'Advanced',
      what: 'A toe-assisted jump. You take off from a back inside edge, usually after a three turn, and land on the opposite foot on a back outside edge.',
      key: 'A clean three turn into the back inside edge, then the toe pick lifts you.',
      tip: 'Keep your shoulders square through the entry.',
      mistake: 'Taking off from a flat edge instead of a true inside edge.' },
    { name: 'Lutz', cat: 'Jumps', level: 'Advanced',
      what: 'A toe-assisted jump taken off a back outside edge, entered on a long curve that goes against the direction you rotate. You land on the opposite foot.',
      key: 'Hold the long outside edge into the jump. That is what makes it a Lutz.',
      tip: 'Stay on the outside edge until the toe pick hits the ice.',
      mistake: 'Flipping onto an inside edge at the last moment.' },
    { name: 'Axel', cat: 'Jumps', level: 'Advanced',
      what: 'The only jump that takes off going forwards. A single Axel has one and a half rotations. You take off from a forward outside edge and land backwards on the opposite foot.',
      key: 'A strong lift of the free knee, plus the extra half turn in the air.',
      tip: 'Drive the free knee up and jump tall before you think about turning.',
      mistake: 'Not getting enough height, which leaves no time to rotate.' },

    { name: 'Upright spin', cat: 'Spins', level: 'Beginner',
      what: 'A spin on one foot with your body upright and your arms and free leg pulled in tight. It is the first spin most skaters learn.',
      key: 'Spin on the front part of the blade, with your weight centred over it.',
      tip: 'Pull your arms and leg in close and look at one spot as you spin.',
      mistake: 'Travelling across the ice because the weight is not centred.' },
    { name: 'Sit spin', cat: 'Spins', level: 'Intermediate',
      what: 'A spin where the skating knee is deeply bent so your thigh is about level with the ice, and the free leg is held in front.',
      key: 'Lower yourself slowly while the spin stays centred.',
      tip: 'Keep your chest lifted and your weight over the spinning foot.',
      mistake: 'Leaning back, which makes you wobble off the centre.' },
    { name: 'Camel spin', cat: 'Spins', level: 'Intermediate',
      what: 'A spin where your free leg is stretched behind you and your body leans forward, so your back and free leg make a long, level line.',
      key: 'Keep the skating leg straight and the free leg level with your back.',
      tip: 'Square your hips to the ice and keep the line long and still.',
      mistake: 'Letting the free leg drop as the spin slows down.' },
    { name: 'Layback spin', cat: 'Spins', level: 'Advanced',
      what: 'An upright spin where the head and shoulders arch gently backwards. It needs a flexible, strong back.',
      key: 'The arch comes from the whole back and core, not just the neck.',
      tip: 'Build back strength and flexibility first, and be careful with your lower back.',
      mistake: 'Dropping the head back without supporting the arch with your core.' },
    { name: 'Biellmann spin', cat: 'Spins', level: 'Advanced',
      what: 'A spin where the free leg is pulled up behind your head and held with both hands. It needs a great deal of flexibility.',
      key: 'Hip, back and shoulder flexibility, plus a strong, centred spin.',
      tip: 'Only work towards it with flexibility training and your coach, never by forcing the stretch.',
      mistake: 'Pulling hard before the body is ready, which can strain the back and hips.' },

    { name: 'Double jumps', cat: 'Jumps', level: 'Advanced', noTry: true,
      what: 'Two full rotations in the air. A Double Axel has two and a half. Every jump from the Salchow to the Lutz has a double version.',
      key: 'More height and a faster, tighter rotation. Pull your arms in as soon as you leave the ice.',
      tip: 'Make the single jump clean and consistent first, and learn doubles with your coach, often on a harness.',
      mistake: 'Starting to turn before you take off, or letting your arms loosen so the rotation slows down.',
      goalPreset: { type: 'custom', title: 'Land my first double jump', emoji: '💎', color: 'rose', tag: 'Jumps', milestones: 'A clean single jump every session\nA tight, fast rotation in off-ice drills\nTry the double with my coach\nLand a double on my own' } },
    { name: 'Triple jumps', cat: 'Jumps', level: 'Advanced', noTry: true,
      what: 'Three full rotations in the air. A Triple Axel has three and a half. They need a lot of height, speed and strength.',
      key: 'A strong takeoff and a very fast, tight air position, then a landing with the rotation finished.',
      tip: 'Get your doubles very consistent first. A jump that lands short of its rotation is marked as under-rotated.',
      mistake: 'Rushing the takeoff, so the jump lands before the rotation is complete.',
      goalPreset: { type: 'custom', title: 'Land my first triple jump', emoji: '👑', color: 'gold', tag: 'Jumps', milestones: 'Consistent double jumps\nStrength and rotation drills most weeks\nTry the triple with my coach\nLand a clean triple' } },
    { name: 'Quad jumps', cat: 'Jumps', level: 'Advanced', noTry: true,
      what: 'Four full rotations in the air. A Quad Axel has four and a half. Only the very top skaters do them.',
      key: 'Huge height, extremely fast rotation, and very strong legs and core.',
      tip: 'These are only trained with a coach, after reliable triples and a lot of strength work.',
      mistake: 'Trying them before triples are reliable, which risks hard falls and injuries.',
      goalPreset: { type: 'custom', title: 'Work towards a quad with my coach', emoji: '✦', color: 'lilac', tag: 'Jumps', milestones: 'Reliable triple jumps\nStrength and core training most weeks\nPlan quad training with my coach' } },
    { name: 'Jump combinations', cat: 'Jumps', level: 'Advanced', noTry: true,
      what: 'Two or more jumps one after the other with no steps in between. The landing of the first jump leads straight into the takeoff of the next.',
      key: 'The foot you land on is the foot you take off from, so the edge and the rhythm have to flow.',
      tip: 'Toe loop and Loop are popular second jumps because they take off from a back outside edge, the edge you land the first jump on.',
      mistake: 'Pausing or putting your free foot down between the jumps.',
      goalPreset: { type: 'custom', title: 'Land my first jump combination', emoji: '🔥', color: 'navy', tag: 'Jumps', milestones: 'A clean first jump with a good landing edge\nThe second jump on its own\nPut them together slowly\nLand the combination at full speed' } },

    { name: 'Flying spins', cat: 'Spins', level: 'Advanced', noTry: true,
      what: 'A spin you enter by jumping. You leap into the spin position, such as a flying camel or flying sit, and land already spinning.',
      key: 'Land on the spinning foot already in the spin position, with your weight centred.',
      tip: 'Practise the jump entry on its own first, then add the spin once the landing is steady.',
      mistake: 'Travelling across the ice after landing because the landing was off-centre.',
      goalPreset: { type: 'custom', title: 'Learn a flying spin', emoji: '❄️', color: 'lilac', tag: 'Spins', milestones: 'A solid spin in the position\nPractise the jump entry on its own\nTry the entry with the spin\nLand it centred' } },
    { name: 'Combination spin', cat: 'Spins', level: 'Intermediate', noTry: true,
      what: 'A spin where you change position without stopping, for example from a sit spin to a camel to an upright spin, keeping your speed.',
      key: 'The spin stays centred and fast while you move from one position to the next.',
      tip: 'Master each position on its own first, then link them together slowly.',
      mistake: 'Slowing down or travelling during the changes.',
      goalPreset: { type: 'custom', title: 'Learn a combination spin', emoji: '🩰', color: 'sage', tag: 'Spins', milestones: 'A spin in each position\nChange position without stopping\nLink three positions\nKeep it centred and fast' } },
    { name: 'Change-foot spin', cat: 'Spins', level: 'Advanced', noTry: true,
      what: 'A spin on one foot, then a change to the other foot, often with a small hop, while you keep spinning.',
      key: 'A quick, clean change of foot that keeps your speed and your centre.',
      tip: 'Keep your arms and free leg tight just before the change, and land the new foot centred.',
      mistake: 'Losing speed or stepping off-centre when you change feet.',
      goalPreset: { type: 'custom', title: 'Learn a change-foot spin', emoji: '✦', color: 'gold', tag: 'Spins', milestones: 'A strong spin on each foot\nPractise the change with a small hop\nKeep your speed through the change\nDo it at full speed' } }  ];

  /* ---------------- CONTENT: off-ice training ---------------- */
  var DRILLS = [
    { name: '5-minute warm-up', cat: 'Warm-up', level: 'Easy', time: '5 min', gear: 'None',
      steps: ['March in place for 1 minute.', 'Do 10 arm circles each way.', 'Swing each leg forwards and back 10 times, then side to side 10 times.', 'Do 10 ankle circles and 10 hip circles each way, then 10 bodyweight squats.'],
      why: 'Warms up your joints and muscles before you stretch, jump or skate.',
      safe: 'Always warm up first. Cold muscles get hurt more easily.' },
    { name: 'Single-leg balance', cat: 'Balance', level: 'Easy', time: '3 min', gear: 'A wall nearby',
      steps: ['Stand on one leg with your free leg in front or behind you.', 'Hold for 30 seconds, then switch legs.', 'Do 3 rounds each side.', 'To make it harder, close your eyes or stand on a folded towel.'],
      why: 'Skating is balance on one edge. This builds the small stabilising muscles in your ankle and hip.',
      safe: 'Stay near a wall or chair so you can catch yourself.' },
    { name: 'Calf raises (releves)', cat: 'Strength', level: 'Easy', time: '4 min', gear: 'None',
      steps: ['Stand tall and rise onto the balls of your feet, slowly.', 'Lower down slowly for 3 counts.', 'Do 3 sets of 12 on two feet.', 'When that feels easy, try 3 sets of 8 on one foot.'],
      why: 'Strong ankles and calves help you control your edges and absorb landings.',
      safe: 'Hold a wall for balance, and stop if you feel pain behind the knee or ankle.' },
    { name: 'Spiral hold at the wall', cat: 'Flexibility', level: 'Medium', time: '5 min', gear: 'A wall',
      steps: ['Rest one hand on the wall and stand tall on one leg.', 'Lift your free leg behind you to a height that feels comfortable.', 'Keep your hips square and your chest lifted.', 'Hold for 20 seconds, 3 times on each side.'],
      why: 'Builds the balance, back strength and hip flexibility you need for spirals.',
      safe: 'Only lift as high as your hips stay square. Never force it.' },
    { name: 'Plank', cat: 'Strength', level: 'Easy', time: '3 min', gear: 'A mat',
      steps: ['Rest on your forearms and toes (or knees to make it easier).', 'Keep a straight line from your head to your hips.', 'Hold for 20 to 40 seconds.', 'Rest for 20 seconds and repeat 3 times.'],
      why: 'A strong core keeps your body steady in jumps and spins.',
      safe: 'Stop if your lower back starts to ache. Drop to your knees instead.' },
    { name: 'Glute bridge', cat: 'Strength', level: 'Easy', time: '4 min', gear: 'A mat',
      steps: ['Lie on your back with your knees bent and feet flat.', 'Squeeze your bottom and lift your hips until your body is a straight line.', 'Lower slowly. Do 3 sets of 12.', 'To make it harder, try it on one leg.'],
      why: 'Strong glutes power your jumps and protect your knees and lower back.',
      safe: 'Keep your ribs down and do not over-arch your back.' },
    { name: 'Wall sit', cat: 'Strength', level: 'Medium', time: '3 min', gear: 'A wall',
      steps: ['Lean your back on a wall and slide down until your thighs are level.', 'Keep your knees over your ankles.', 'Hold for 30 seconds.', 'Rest and repeat 3 times.'],
      why: 'Builds the leg endurance you need to hold a bent-knee skating position.',
      safe: 'Do not go lower than level thighs, and stop if your knees hurt.' },
    { name: 'Dead bug', cat: 'Strength', level: 'Easy', time: '4 min', gear: 'A mat',
      steps: ['Lie on your back with your arms up and knees bent over your hips.', 'Slowly lower the opposite arm and leg, keeping your back flat on the floor.', 'Return and switch sides.', 'Do 3 sets of 8 on each side.'],
      why: 'Trains your core to stay still while your arms and legs move, like in a jump.',
      safe: 'Move slowly and keep your lower back pressed to the floor.' },
    { name: 'Landing hold', cat: 'Jump prep', level: 'Medium', time: '5 min', gear: 'Trainers and a non-slip floor',
      steps: ['Do a small jump straight up, with no spin.', 'Land on one foot with a soft knee, your free leg stretched behind you and your arms out.', 'Freeze for 3 seconds, then switch feet.', 'Do 5 on each foot, for 2 rounds.'],
      why: 'Practises the strong, calm landing position that every jump finishes with.',
      safe: 'Do not add spins off the ice unless your coach says so. Land softly and stop if you feel tired.' },
    { name: 'Jump rope', cat: 'Cardio', level: 'Easy', time: '5 min', gear: 'A skipping rope',
      steps: ['Jump with small, light hops on the balls of your feet.', 'Skip for 1 minute, then rest for 30 seconds.', 'Do 3 rounds.', 'Later, try alternating feet.'],
      why: 'Builds stamina, rhythm and springy ankles.',
      safe: 'Skip on a floor with a little give, not hard concrete.' },
    { name: 'Squat jumps', cat: 'Jump prep', level: 'Medium', time: '4 min', gear: 'None',
      steps: ['Squat down with your chest lifted.', 'Jump up as tall as you can, with your arms swinging up.', 'Land quietly in a squat with soft knees.', 'Do 3 sets of 8.'],
      why: 'Builds the explosive power you need to get height on your jumps.',
      safe: 'Land softly. If your landings are loud, slow down.' },
    { name: 'Spotting drill', cat: 'Spin prep', level: 'Easy', time: '3 min', gear: 'None',
      steps: ['Pick a spot on the wall at eye level.', 'Turn slowly in a circle, keeping your eyes on the spot for as long as you can.', 'Snap your head around to find the spot again.', 'Do 5 turns each way, slowly.'],
      why: 'Spotting keeps you from getting dizzy and helps you spin faster.',
      safe: 'Stop and sit down if you feel dizzy. Clear the space around you first.' },
    { name: 'Tight position hold', cat: 'Spin prep', level: 'Medium', time: '4 min', gear: 'A wall nearby',
      steps: ['Rise onto the ball of one foot, holding the wall at first.', 'Pull your arms and free leg in tight and stand tall.', 'Hold for 10 seconds, then switch feet.', 'Do 3 rounds each side, and try it without the wall when it feels steady.'],
      why: 'Teaches the centred, tight shape of a fast upright spin.',
      safe: 'Use the wall until you are steady.' },
    { name: 'Hamstring stretch', cat: 'Flexibility', level: 'Easy', time: '4 min', gear: 'A towel or strap',
      steps: ['Lie on your back and loop a towel around one foot.', 'Lift that leg towards the ceiling, with the knee soft.', 'Hold for 30 to 45 seconds.', 'Switch legs and repeat twice each.'],
      why: 'Flexible hamstrings help your spirals, camel spins and landings.',
      safe: 'Stretch only after warming up. No bouncing, and stop if it hurts.' },
    { name: 'Hip flexor lunge stretch', cat: 'Flexibility', level: 'Easy', time: '4 min', gear: 'A mat',
      steps: ['Kneel on one knee with the other foot in front.', 'Tuck your tailbone under and lean forwards gently.', 'Hold for 30 seconds.', 'Switch sides and repeat twice each.'],
      why: 'Open hips help your free leg go behind you in spirals and arabesques.',
      safe: 'Keep the movement gentle and put a cushion under your knee.' },
    { name: 'Butterfly stretch', cat: 'Flexibility', level: 'Easy', time: '3 min', gear: 'A mat',
      steps: ['Sit tall and put the soles of your feet together.', 'Let your knees fall out to the sides.', 'Hold for 45 seconds, breathing slowly.', 'Do 2 rounds.'],
      why: 'Gently opens the inner hips for turnout.',
      safe: 'Do not push your knees down with force.' },
    { name: 'Cat-cow and cobra', cat: 'Flexibility', level: 'Easy', time: '4 min', gear: 'A mat',
      steps: ['On your hands and knees, arch your back up, then dip it down, slowly, 10 times.', 'Lie on your tummy and lift your chest into a small cobra for 15 seconds.', 'Rest and repeat 3 times.'],
      why: 'Keeps your spine mobile for layback spins and a good skating posture.',
      safe: 'Keep it gentle and stop if your lower back pinches.' },
    { name: 'Skater hops', cat: 'Cardio', level: 'Medium', time: '4 min', gear: 'Trainers and a non-slip floor',
      steps: ['Bound sideways from one foot to the other, like a skating push.', 'Land softly on one foot, with a bent knee.', 'Hold each landing for a second.', 'Do 3 rounds of 30 seconds.'],
      why: 'Copies the sideways push of skating and builds glute and leg strength.',
      safe: 'Land softly and keep your knee over your toes.' },
    { name: 'Cool-down stretch', cat: 'Warm-up', level: 'Easy', time: '5 min', gear: 'A mat',
      steps: ['Rest in child\'s pose for 30 seconds.', 'Stretch each calf and each front thigh for 30 seconds.', 'Finish with 1 minute of slow deep breaths.'],
      why: 'Helps your body settle after training.',
      safe: 'Stretch gently. You should feel a stretch, never pain.' }
  ];

  var ELEMENT_SUGGESTIONS = (function () {
    var out = [];
    var jumps = ['Axel', 'Lutz', 'Flip', 'Loop', 'Salchow', 'Toe Loop'];
    var rots = ['Single', 'Double', 'Triple', 'Quad'];
    jumps.forEach(function (j) { out.push(j); rots.forEach(function (r) { out.push(r + ' ' + j); }); });
    ['Waltz jump', 'Upright spin', 'Sit spin', 'Camel spin', 'Layback spin', 'Biellmann spin', 'Footwork', 'Spiral', 'Spread eagle', 'Ina Bauer', 'Jump combination', 'Flying camel spin', 'Flying sit spin', 'Combination spin', 'Change-foot spin'].forEach(function (x) { out.push(x); });
    return out;
  })();

  /* ---------------- LOGIC: weeks, streaks, goal progress ---------------- */
  // A week runs Monday to Sunday.
  function weekIndex(dt) {
    var days = Math.floor(Date.UTC(dt.getFullYear(), dt.getMonth(), dt.getDate()) / 86400000);
    return Math.floor((days + 3) / 7);
  }
  function computeStreaks(dates, now) {
    var weeks = [];
    var seen = {};
    dates.forEach(function (d) { var w = weekIndex(d); if (!seen[w]) { seen[w] = 1; weeks.push(w); } });
    weeks.sort(function (a, b) { return a - b; });
    if (!weeks.length) return { current: 0, best: 0 };
    var best = 1, run = 1;
    for (var i = 1; i < weeks.length; i++) {
      run = (weeks[i] === weeks[i - 1] + 1) ? run + 1 : 1;
      if (run > best) best = run;
    }
    var thisWeek = weekIndex(now || new Date());
    var current = weeks[weeks.length - 1] >= thisWeek - 1 ? run : 0;
    return { current: current, best: best };
  }
  function sessionDate(s) {
    var d = new Date((s && (s.savedAt || s.date)) || NaN);
    return isNaN(d) ? null : d;
  }
  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
  function mondayOf(now) {
    var d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var dow = (d.getDay() + 6) % 7;      // Monday = 0
    d.setDate(d.getDate() - dow);
    return d;
  }
  function periodStart(g, now) {
    if (g.period === 'month') return new Date(now.getFullYear(), now.getMonth(), 1);
    if (g.period === 'total') { var c = new Date(g.createdAt || now); return isNaN(c) ? new Date(0) : c; }
    return mondayOf(now);
  }
  function periodWords(g) {
    return g.period === 'month' ? 'this month' : g.period === 'total' ? 'since you set this goal' : 'this week';
  }

  function dayStr(d) {
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (day < 10 ? '0' : '') + day;
  }
  function weekDays(now) {
    var mon = mondayOf(now), out = [];
    for (var i = 0; i < 7; i++) out.push(new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i));
    return out;
  }
  function bestScore(sessions, element, skill) {
    var best = 0;
    sessions.forEach(function (s) {
      if (element && normEl(s.element) !== normEl(element)) return;
      var v;
      if (skill) {
        var key = null;
        Object.keys(s.scores || {}).forEach(function (k) { if (k.trim().toLowerCase() === skill.trim().toLowerCase()) key = k; });
        v = key === null ? NaN : Number(s.scores[key]);
      } else v = Number(s.score);
      if (!isNaN(v) && v > best) best = v;
    });
    return best;
  }

  // Returns { cur, target, pct, label, complete, recurring }
  function goalProgress(g, ctx) {
    var now = ctx.now || new Date();
    var sessions = ctx.sessions || [];
    var cur = 0, target = Number(g.target) || 1, label = '', recurring = false;

    if (g.type === 'score') {
      cur = bestScore(sessions, g.element);
      if (g.mode === 'improve') label = 'Best score: ' + (cur || '-') + ' (started at ' + (g.baseline || 0) + ') · goal ' + target;
      else label = cur ? 'Best score so far: ' + cur + ' / ' + target : 'No saved sessions yet for ' + (g.element || 'any element');
    } else if (g.type === 'skill') {
      cur = bestScore(sessions, g.element, g.skill);
      label = cur ? 'Best ' + g.skill + (g.element ? ' on ' + g.element : '') + ': ' + cur + ' / ' + target : 'No saved ' + g.skill + ' scores yet';
    } else if (g.type === 'sessions') {
      var start = periodStart(g, now);
      sessions.forEach(function (s) {
        if (g.element && normEl(s.element) !== normEl(g.element)) return;
        var d = sessionDate(s);
        if (d && d >= start) cur++;
      });
      recurring = g.period === 'week' || g.period === 'month';
      label = cur + ' of ' + target + ' session' + (target === 1 ? '' : 's') + ' ' + periodWords(g);
    } else if (g.type === 'streak') {
      cur = (ctx.streak && ctx.streak.current) || 0;
      label = cur + ' of ' + target + ' weeks in a row';
    } else if (g.type === 'habit') {
      var days = weekDays(now).map(dayStr);
      cur = (g.checkins || []).filter(function (x, i, arr) { return days.indexOf(x) >= 0 && arr.indexOf(x) === i; }).length;
      recurring = true;
      label = cur + ' of ' + target + ' day' + (target === 1 ? '' : 's') + ' this week';
    } else if (g.type === 'counter') {
      cur = Number(g.count) || 0;
      label = cur + ' / ' + target + ' ' + (g.unit || 'times');
    } else {
      var ms = g.milestones || [];
      if (ms.length) {
        target = ms.length;
        cur = ms.filter(function (m) { return m.done; }).length;
        label = cur + ' of ' + target + ' steps done';
      } else {
        target = 1; cur = g.done ? 1 : 0;
        label = g.done ? 'Done' : 'Not done yet';
      }
    }
    var pct;
    if (g.type === 'score' && g.mode === 'improve') {
      // progress measured from where you started, not from zero
      var base = Number(g.baseline) || 0;
      pct = target > base ? clamp(Math.round(((cur - base) / (target - base)) * 100), 0, 100) : (cur >= target ? 100 : 0);
    } else {
      pct = clamp(Math.round((cur / target) * 100), 0, 100);
    }
    var complete = !!g.done || pct >= 100;
    return { cur: cur, target: target, pct: complete ? 100 : pct, label: label, complete: complete, recurring: recurring };
  }

  function deadlineInfo(g, now) {
    if (!g.deadline) return { text: '', late: false };
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(g.deadline);
    if (!m) return { text: '', late: false };
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var dl = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    var diff = Math.round((dl - today) / 86400000);
    var nice = dl.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
    if (diff > 1) return { text: diff + ' days left · ' + nice, late: false };
    if (diff === 1) return { text: '1 day left · ' + nice, late: false };
    if (diff === 0) return { text: 'Due today', late: false };
    return { text: 'Overdue by ' + (-diff) + (diff === -1 ? ' day' : ' days') + ' · ' + nice, late: true };
  }

  function sortGoals(goals, ctx) {
    return goals.map(function (g) { return { g: g, p: goalProgress(g, ctx) }; }).sort(function (a, b) {
      var ad = a.p.complete && !a.p.recurring, bd = b.p.complete && !b.p.recurring;
      if (ad !== bd) return ad ? 1 : -1;
      if (!!a.g.pinned !== !!b.g.pinned) return a.g.pinned ? -1 : 1;
      var da = a.g.deadline || '9999-12-31', db = b.g.deadline || '9999-12-31';
      if (da !== db) return da < db ? -1 : 1;
      return String(b.g.createdAt || '').localeCompare(String(a.g.createdAt || ''));
    });
  }

  /* ---------------- STYLES ---------------- */
  function addStyles() {
    var css = [
      '.gl-chips{display:flex;flex-wrap:wrap;gap:.6rem;margin:1rem 0 1.4rem}',
      '.gl-chip{padding:.5rem 1.1rem;border-radius:50px;border:1.5px solid var(--blush-mid,#F2D8DE);background:#fff;font-size:.78rem;color:var(--text-mid,#4A5A73);cursor:pointer;font-family:Jost,sans-serif;transition:all .2s}',
      '.gl-chip:hover{background:var(--blush,#F9EEF0)}',
      '.gl-chip.on{background:var(--navy,#1E2D4A);color:#fff;border-color:var(--navy,#1E2D4A)}',
      '.gl-tabs{display:flex;gap:0;border-bottom:1px solid var(--blush-mid,#F2D8DE);margin-bottom:1.4rem;overflow-x:auto}',
      '.gl-tab{padding:.8rem 1.4rem;font-size:.8rem;letter-spacing:.08em;text-transform:uppercase;color:var(--text-soft,#7A8FA8);cursor:pointer;border-bottom:2px solid transparent;white-space:nowrap;font-family:Jost,sans-serif}',
      '.gl-tab.on{color:var(--navy,#1E2D4A);border-bottom-color:var(--rose,#C87A8A)}',
      '.gl-search{width:100%;max-width:420px;padding:.7rem 1.1rem;border:1.5px solid var(--blush-mid,#F2D8DE);border-radius:50px;font-family:Jost,sans-serif;font-size:.85rem;outline:none;background:#fff;box-sizing:border-box}',
      '.gl-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:1.2rem}',
      '.gl-card{background:#fff;border:1px solid var(--blush-mid,#F2D8DE);border-radius:20px;padding:1.4rem;display:flex;flex-direction:column;gap:.7rem;min-width:0}',
      '.gl-card-top{display:flex;justify-content:space-between;gap:.8rem;align-items:flex-start;flex-wrap:wrap}',
      '.gl-card-name{font-family:"DM Serif Display",serif;font-size:1.25rem;color:var(--navy,#1E2D4A)}',
      '.gl-tags{display:flex;gap:.4rem;flex-wrap:wrap}',
      '.gl-tag{font-size:.64rem;letter-spacing:.06em;text-transform:uppercase;padding:.25rem .7rem;border-radius:50px;background:var(--blush,#F9EEF0);color:var(--rose,#C87A8A);font-family:Jost,sans-serif}',
      '.gl-tag.lvl{background:#EAF3EE;color:#3E8E66}.gl-tag.lvl.m{background:#FBF3E1;color:#9A7420}.gl-tag.lvl.h{background:#F9E4E4;color:#B04545}',
      '.gl-text{font-size:.85rem;color:var(--text-mid,#4A5A73);line-height:1.7;margin:0;font-weight:300}',
      '.gl-row{font-size:.82rem;color:var(--text-mid,#4A5A73);line-height:1.65}',
      '.gl-row b{display:block;font-family:Caveat,cursive;font-size:1rem;color:var(--rose,#C87A8A);font-weight:600;margin-bottom:.1rem}',
      '.gl-steps{margin:.2rem 0 0;padding-left:1.2rem;font-size:.82rem;color:var(--text-mid,#4A5A73);line-height:1.7}',
      '.gl-safe{font-size:.76rem;color:#8A5A66;background:var(--blush,#F9EEF0);border-radius:12px;padding:.6rem .8rem;line-height:1.55}',
      '.gl-actions{display:flex;gap:.6rem;flex-wrap:wrap;margin-top:auto;padding-top:.4rem}',
      '.gl-btn{background:var(--navy,#1E2D4A);color:#fff;border:none;border-radius:50px;padding:.6rem 1.3rem;font-size:.72rem;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;font-family:Jost,sans-serif}',
      '.gl-btn.ghost{background:transparent;color:var(--navy,#1E2D4A);border:1.5px solid var(--blush-deep,#E8B8C2)}',
      '.gl-btn.sm{padding:.4rem .9rem;font-size:.66rem}',
      '.gl-note{font-size:.78rem;color:#7A8FA8;background:#fff;border:1px dashed var(--blush-deep,#E8B8C2);border-radius:14px;padding:.8rem 1rem;line-height:1.6;margin-bottom:1.2rem}',
      '.gl-empty{text-align:center;color:#7A8FA8;font-size:.9rem;padding:2rem 1rem}',
      /* goals */
      '.gl-goals-head{display:flex;justify-content:space-between;align-items:flex-end;gap:1rem;flex-wrap:wrap;margin-bottom:1.2rem}',
      '.gl-goal{display:flex;gap:1rem;padding:1rem 0;border-top:1px solid var(--blush-mid,#F2D8DE)}',
      '.gl-goal:first-child{border-top:none}',
      '.gl-goal-emoji{width:46px;height:46px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.3rem;flex:0 0 46px}',
      '.gl-goal-main{flex:1;min-width:0}',
      '.gl-goal-title{font-family:"DM Serif Display",serif;font-size:1.05rem;color:var(--navy,#1E2D4A);word-break:break-word}',
      '.gl-goal.done .gl-goal-title{text-decoration:line-through;opacity:.6}',
      '.gl-bar{height:9px;border-radius:9px;background:var(--blush,#F9EEF0);margin:.6rem 0 .35rem;overflow:hidden}',
      '.gl-bar > div{height:100%;border-radius:9px;transition:width .5s}',
      '.gl-meta{font-size:.76rem;color:#7A8FA8;display:flex;gap:.9rem;flex-wrap:wrap}',
      '.gl-meta .late{color:#C0504D}',
      '.gl-goal-notes{font-size:.78rem;color:var(--text-mid,#4A5A73);margin-top:.4rem;line-height:1.55}',
      '.gl-ms{margin:.5rem 0 0;display:flex;flex-direction:column;gap:.3rem}',
      '.gl-ms label{display:flex;gap:.55rem;align-items:flex-start;font-size:.8rem;color:var(--text-mid,#4A5A73);cursor:pointer;line-height:1.5}',
      '.gl-ms input{margin-top:.2rem;accent-color:#C87A8A}',
      '.gl-goal-btns{display:flex;gap:.5rem;flex-wrap:wrap;margin-top:.6rem}',
      '.gl-goal-top{display:flex;justify-content:space-between;gap:.5rem;align-items:flex-start}',
      '.gl-star{background:none;border:none;font-size:1.15rem;cursor:pointer;color:#C9CED8;padding:0 .2rem;line-height:1}',
      '.gl-star.on{color:#D9A441}',
      '.gl-tagchip{font-size:.62rem;letter-spacing:.06em;text-transform:uppercase;padding:.15rem .6rem;border-radius:50px;background:var(--blush,#F9EEF0);color:var(--rose,#C87A8A)}',
      '.gl-days{display:flex;gap:.4rem;margin:.6rem 0 .2rem;flex-wrap:wrap}',
      '.gl-day{width:34px;height:34px;border-radius:50%;border:1.5px solid var(--blush-deep,#E8B8C2);background:#fff;font-size:.72rem;color:var(--navy,#1E2D4A);cursor:pointer;font-family:Jost,sans-serif}',
      '.gl-day.on{color:#fff}',
      '.gl-day.today{box-shadow:0 0 0 2px var(--navy,#1E2D4A)}',
      '.gl-day:disabled{opacity:.35;cursor:default}',
      '.gl-count{display:flex;gap:.4rem;flex-wrap:wrap;margin-top:.6rem}',
      '.gl-filters{display:flex;gap:.45rem;flex-wrap:wrap;margin:-.2rem 0 .8rem}',
      '.gl-filters .gl-chip{padding:.3rem .8rem;font-size:.7rem}',
      '.gl-color-in{width:34px;height:34px;padding:0;border:none;background:none;cursor:pointer;border-radius:50%}',
           /* add-to-home-screen banner */
      '.gl-banner{position:fixed;left:1rem;right:1rem;bottom:calc(1rem + env(safe-area-inset-bottom,0px));max-width:520px;margin:0 auto;background:#fff;border:1px solid var(--blush-deep,#E8B8C2);border-radius:20px;box-shadow:0 10px 40px rgba(30,45,74,.22);padding:.8rem .9rem;display:none;align-items:center;gap:.8rem;z-index:900;box-sizing:border-box}',
      '.gl-banner.show{display:flex;animation:glUp .45s ease}',
      '@keyframes glUp{from{transform:translateY(30px);opacity:0}to{transform:none;opacity:1}}',
      '.gl-banner-icon{width:46px;height:46px;border-radius:12px;flex:0 0 46px}',
      '.gl-banner-text{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.35}',
      '.gl-banner-text b{font-family:"DM Serif Display",serif;font-weight:400;font-size:.98rem;color:var(--navy,#1E2D4A)}',
      '.gl-banner-text span{font-size:.76rem;color:#7A8FA8}',
      '.gl-banner-x{background:none;border:none;font-size:1.05rem;color:#9AA7BA;cursor:pointer;padding:.3rem}',
      '.gl-steps2{counter-reset:s;list-style:none;padding:0;margin:1rem 0 0;display:flex;flex-direction:column;gap:.8rem}',
      '.gl-steps2 li{counter-increment:s;display:flex;gap:.8rem;align-items:flex-start;font-size:.88rem;color:var(--text-mid,#4A5A73);line-height:1.6}',
      '.gl-steps2 li:before{content:counter(s);flex:0 0 28px;height:28px;border-radius:50%;background:var(--blush,#F9EEF0);color:var(--rose,#C87A8A);display:flex;align-items:center;justify-content:center;font-size:.8rem;font-family:Jost,sans-serif}',
      '.gl-perks{font-size:.8rem;color:#7A8FA8;margin-top:.6rem;line-height:1.6}',
      '.gl-inline-ico{display:inline-block;vertical-align:-3px}',
      '@media(min-width:900px){.gl-banner{left:auto;right:1.5rem;margin:0}}',
       /* modal */
      '.gl-modal{display:none;position:fixed;inset:0;background:rgba(30,45,74,.55);z-index:1500;align-items:center;justify-content:center;padding:1rem}',
      '.gl-modal.open{display:flex}',
      '.gl-modal-box{background:#fff;border-radius:24px;max-width:560px;width:100%;max-height:92vh;overflow-y:auto;padding:1.8rem;position:relative;box-sizing:border-box}',
      '.gl-x{position:absolute;top:1rem;right:1.1rem;background:none;border:none;font-size:1.3rem;cursor:pointer;color:#7A8FA8}',
      '.gl-modal-title{font-family:"DM Serif Display",serif;font-size:1.5rem;color:var(--navy,#1E2D4A);margin-bottom:.2rem}',
      '.gl-label{display:block;font-family:Caveat,cursive;font-size:1.05rem;color:var(--rose,#C87A8A);margin:1rem 0 .3rem}',
      '.gl-input{width:100%;padding:.65rem 1rem;border:1.5px solid var(--blush-mid,#F2D8DE);border-radius:14px;font-family:Jost,sans-serif;font-size:.85rem;outline:none;box-sizing:border-box;background:#FDF8F5;color:var(--navy,#1E2D4A)}',
      '.gl-input:focus{border-color:var(--rose,#C87A8A)}',
      '.gl-two{display:grid;grid-template-columns:1fr 1fr;gap:.7rem}',
      '.gl-emojis{display:flex;flex-wrap:wrap;gap:.4rem}',
      '.gl-emoji{width:40px;height:40px;border-radius:50%;border:1.5px solid var(--blush-mid,#F2D8DE);background:#fff;font-size:1.15rem;cursor:pointer}',
      '.gl-emoji.on{border-color:var(--navy,#1E2D4A);background:var(--blush,#F9EEF0)}',
      '.gl-sw{width:30px;height:30px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 1.5px var(--blush-mid,#F2D8DE);cursor:pointer}',
      '.gl-sw.on{box-shadow:0 0 0 2.5px var(--navy,#1E2D4A)}',
      '.gl-err{color:#C0504D;font-size:.8rem;min-height:1.2rem;margin-top:.7rem}',
      '.gl-help{font-size:.74rem;color:#7A8FA8;margin-top:.3rem;line-height:1.5}',
      '@media(max-width:600px){.gl-two{grid-template-columns:1fr}.gl-modal-box{padding:1.4rem 1.2rem}.gl-goal{gap:.7rem}}',
      /* phone nav: stop the top bar from being wider than the screen */
      '@media(max-width:600px){nav{padding:.9rem 1rem;gap:.5rem}nav > div:last-of-type{gap:.5rem}nav .nav-pill{padding:.55rem .9rem;font-size:.66rem;letter-spacing:.05em;white-space:nowrap}nav .avatar{width:30px;height:30px;flex:0 0 30px}nav .logo{font-size:1.2rem;gap:.35rem;min-width:0}}',
      '@media(max-width:360px){nav .nav-pill{padding:.5rem .7rem;font-size:.62rem}nav .logo{font-size:1.05rem}}'
    ].join('\n');
    var st = document.createElement('style');
    st.id = 'gl-styles';
    st.textContent = css;
    document.head.appendChild(st);
  }

  /* ---------------- LEARN PAGE ---------------- */
  var learn = { tab: 'elements', cat: 'All', q: '' };

  function chips(list, current, fn) {
    return '<div class="gl-chips">' + list.map(function (c) {
      return '<button class="gl-chip' + (c === current ? ' on' : '') + '" onclick="GL.' + fn + '(\'' + c.replace(/'/g, '') + '\')">' + esc(c) + '</button>';
    }).join('') + '</div>';
  }
  function lvlClass(level) {
    return level === 'Advanced' || level === 'Hard' ? 'lvl h' : (level === 'Intermediate' || level === 'Medium' ? 'lvl m' : 'lvl');
  }

  function elementCardHtml(e, i) {
    return '<div class="gl-card">' +
      '<div class="gl-card-top"><div class="gl-card-name">' + esc(e.name) + '</div>' +
      '<div class="gl-tags"><span class="gl-tag">' + esc(e.cat.replace(/s$/, '')) + '</span><span class="gl-tag ' + lvlClass(e.level) + '">' + esc(e.level) + '</span></div></div>' +
      '<p class="gl-text">' + esc(e.what) + '</p>' +
      '<div class="gl-row"><b>The key idea</b>' + esc(e.key) + '</div>' +
      '<div class="gl-row"><b>Coach tip</b>' + esc(e.tip) + '</div>' +
      '<div class="gl-row"><b>Common mistake</b>' + esc(e.mistake) + '</div>' +
      '<div class="gl-actions">' + (e.noTry ? '' : '<button class="gl-btn" onclick="GL.tryElement(' + i + ')">Get feedback ✦</button>') +
      '<button class="gl-btn ghost" onclick="GL.goalForElement(' + i + ')">Make it a goal</button></div></div>';
  }
  function drillCardHtml(d, i) {
    return '<div class="gl-card">' +
      '<div class="gl-card-top"><div class="gl-card-name">' + esc(d.name) + '</div>' +
      '<div class="gl-tags"><span class="gl-tag">' + esc(d.cat) + '</span><span class="gl-tag ' + lvlClass(d.level) + '">' + esc(d.level) + '</span></div></div>' +
      '<div class="gl-meta"><span>⏱ ' + esc(d.time) + '</span><span>🎒 ' + esc(d.gear) + '</span></div>' +
      '<ol class="gl-steps">' + d.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
      '<div class="gl-row"><b>Why it helps</b>' + esc(d.why) + '</div>' +
      '<div class="gl-safe">🛟 ' + esc(d.safe) + '</div>' +
      '<div class="gl-actions"><button class="gl-btn ghost" onclick="GL.goalForDrill(' + i + ')">Add to my goals</button></div></div>';
  }

  function buildLearnHtml() {
    var h = '<div class="gl-tabs">' +
      '<div class="gl-tab' + (learn.tab === 'elements' ? ' on' : '') + '" onclick="GL.setTab(\'elements\')">Elements guide</div>' +
      '<div class="gl-tab' + (learn.tab === 'training' ? ' on' : '') + '" onclick="GL.setTab(\'training\')">Off-ice training</div></div>';
    var q = learn.q.trim().toLowerCase();
    var items = [];
    if (learn.tab === 'elements') {
      h += '<input class="gl-search" id="gl-search" placeholder="Search elements..." value="' + esc(learn.q) + '" oninput="GL.setSearch(this.value)">';
      h += chips(['All', 'Skills', 'Jumps', 'Spins'], learn.cat, 'setCat');
      ELEMENTS.forEach(function (e, i) {
        if (learn.cat !== 'All' && e.cat !== learn.cat) return;
        if (q && (e.name + ' ' + e.what + ' ' + e.tip + ' ' + e.key).toLowerCase().indexOf(q) < 0) return;
        items.push(elementCardHtml(e, i));
      });
    } else {
      h += '<div class="gl-note">🛟 These are general fitness ideas, not medical advice. Warm up first, stop if anything hurts or you feel dizzy, and check with a coach, parent or doctor if you are under 18 or have an injury.</div>';
      h += '<input class="gl-search" id="gl-search" placeholder="Search drills..." value="' + esc(learn.q) + '" oninput="GL.setSearch(this.value)">';
      h += chips(['All', 'Warm-up', 'Balance', 'Strength', 'Flexibility', 'Jump prep', 'Spin prep', 'Cardio'], learn.cat, 'setCat');
      DRILLS.forEach(function (d, i) {
        if (learn.cat !== 'All' && d.cat !== learn.cat) return;
        if (q && (d.name + ' ' + d.why + ' ' + d.steps.join(' ')).toLowerCase().indexOf(q) < 0) return;
        items.push(drillCardHtml(d, i));
      });
    }
    h += items.length ? '<div class="gl-grid">' + items.join('') + '</div>' : '<div class="gl-empty">Nothing matches that. Try another word or filter ♡</div>';
    return h;
  }

  function renderLearn(keepFocus) {
    var body = $('gl-learn-body');
    if (!body) return;
    body.innerHTML = buildLearnHtml();
    if (keepFocus) {
      var s = $('gl-search');
      if (s) { s.focus(); var v = s.value; s.value = ''; s.value = v; }
    }
  }

  function buildLearnPage() {
    if ($('page-learn')) return;
    var page = document.createElement('div');
    page.id = 'page-learn';
    page.className = 'page-view';
    page.innerHTML = '<div class="inner-page">' +
      '<div style="margin-bottom:2rem">' +
      '<div class="page-eyebrow">Learn ✦</div>' +
      '<div class="page-h1">Learn &amp; <em>train</em></div>' +
      '<p class="page-sub-text">Understand each jump, spin and skill, and train off the ice on the days you cannot skate ♡</p></div>' +
      '<div id="gl-learn-body"></div></div>';
    // put it next to the other pages (the footer lives inside the Home page, so don't use that)
    var anchor = $('page-marketplace') || $('page-progress') || $('page-feedback');
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(page, anchor.nextSibling);
    else document.body.appendChild(page);
  }

  function addNavLinks() {
    // desktop
    var mk = $('nav-marketplace');
    if (mk && !$('nav-learn')) {
      var li = mk.parentNode.cloneNode(true);
      var a = li.querySelector('a');
      a.id = 'nav-learn';
      a.classList.remove('active');
      a.setAttribute('onclick', "showPage('learn')");
      a.textContent = 'Learn';
      mk.parentNode.parentNode.insertBefore(li, mk.parentNode);
    }
    // mobile menu
    var mm = $('mobile-menu');
    if (mm && !mm.querySelector('[data-gl-learn]')) {
      var links = Array.prototype.slice.call(mm.querySelectorAll('a'));
      var mkm = links.filter(function (x) { return x.textContent.trim().toLowerCase() === 'marketplace'; })[0];
      if (mkm) {
        var c = mkm.cloneNode(true);
        c.setAttribute('onclick', "showPage('learn');closeMobileMenu()");
        c.setAttribute('data-gl-learn', '1');
        c.textContent = 'Learn';
        mkm.parentNode.insertBefore(c, mkm);
      }
    }
  }

  /* ---------------- GOALS ---------------- */
  var COLORS = { rose: '#C87A8A', navy: '#1E2D4A', sage: '#6FA88A', gold: '#D9A441', lilac: '#9C8AC4' };
  var EMOJIS = ['🎯', '⛸️', '🩰', '❄️', '✦', '♡', '🔥', '💎', '👑', '🌸'];
  var TAGS = ['Jumps', 'Spins', 'Skills', 'Fitness', 'Flexibility', 'Competition', 'Personal'];
  var TYPES = ['score', 'skill', 'sessions', 'streak', 'habit', 'counter', 'custom'];
  var TYPE_LABELS = { score: '🎯 Reach a score', skill: '💪 Improve a skill', sessions: '📅 Practise regularly', streak: '🔥 Weekly streak', habit: '✅ Habit (days a week)', counter: '🔢 Count anything', custom: '✍️ My own goal' };
  var TYPE_NAMES = { score: 'Score goal', skill: 'Skill goal', sessions: 'Practice goal', streak: 'Streak goal', habit: 'Habit', counter: 'Counter', custom: 'My own goal' };
  var SKILL_SUGGESTIONS = ['Entry edge', 'Free leg position', 'Air position', 'Landing', 'Flow out', 'Hip rotation', 'Landing edge'];
  function colorOf(c) { return COLORS[c] || (/^#[0-9a-fA-F]{6}$/.test(c || '') ? c : COLORS.rose); }

  var TEMPLATES = [
    { label: 'Reach 80 on my Triple Loop', p: { type: 'score', title: 'Reach 80 on my Triple Loop', element: 'Triple Loop', target: 80, emoji: '💎', color: 'rose', tag: 'Jumps' } },
    { label: 'Improve my Axel by 10 points', p: { type: 'score', mode: 'improve', title: 'Improve my Axel by 10 points', element: 'Axel', improveBy: 10, target: 10, emoji: '👑', color: 'gold', tag: 'Jumps' } },
    { label: 'Landing score of 75', p: { type: 'skill', title: 'Nail my landings', skill: 'Landing', target: 75, emoji: '✦', color: 'lilac', tag: 'Skills' } },
    { label: 'Save 2 sessions every week', p: { type: 'sessions', title: 'Skate every week', target: 2, period: 'week', emoji: '⛸️', color: 'navy' } },
    { label: 'Build a 4-week streak', p: { type: 'streak', title: 'Build a 4-week streak', target: 4, emoji: '🔥', color: 'gold' } },
    { label: 'Stretch 5 days a week', p: { type: 'habit', title: 'Stretch', target: 5, emoji: '🩰', color: 'sage', tag: 'Flexibility' } },
    { label: 'Jump rope 1000 skips', p: { type: 'counter', title: 'Jump rope 1000 skips', target: 1000, unit: 'skips', count: 0, emoji: '🔥', color: 'rose', tag: 'Fitness' } },
    { label: 'Learn the Biellmann', p: { type: 'custom', title: 'Learn the Biellmann', emoji: '🩰', color: 'lilac', tag: 'Spins', milestones: 'Stretch my hips and back most days\nHold my free leg behind me for 10 seconds\nHold it with both hands\nTry it in a spin with my coach' } },
    { label: 'Land my first Double Axel', p: { type: 'custom', title: 'Land my first Double Axel', emoji: '👑', color: 'sage', tag: 'Jumps', milestones: 'A clean Waltz jump every session\nA solid single Axel\nPractise the double with my coach\nLand it on my own' } }
  ];

  var G = { uid: null, loaded: false, loading: false, goals: [], sessions: [] };
  var gfilter = { status: 'all', tag: '' };
  var form = { id: null, type: 'score', emoji: '🎯', color: 'rose' };

  function activePageId() {
    var p = document.querySelector('.page-view.active');
    return p ? p.id.replace('page-', '') : '';
  }

  function loadGoalData() {
    var user = window._glideologyUser, db = window._glideologyDb;
    if (!user || !db) return Promise.resolve(false);
    G.loading = true;
    return import(FS_URL).then(function (fs) {
      return fs.getDoc(fs.doc(db, 'users', user.uid)).then(function (snap) {
        G.goals = (snap.exists() && Array.isArray(snap.data().goals)) ? snap.data().goals : [];
        return fs.getDocs(fs.query(fs.collection(db, 'users', user.uid, 'sessions'), fs.orderBy('savedAt', 'desc'), fs.limit(1000)));
      }).then(function (ss) {
        G.sessions = ss.docs.map(function (d) { return d.data(); });
        G.uid = user.uid; G.loaded = true; G.loading = false;
        return true;
      });
    }).catch(function (e) {
      console.warn('goals load:', e);
      G.loading = false;
      return false;
    });
  }

  function saveGoals(next) {
    var user = window._glideologyUser, db = window._glideologyDb;
    if (!user || !db) { toast('Please sign in first ♡'); return Promise.reject(new Error('not signed in')); }
    var clean = JSON.parse(JSON.stringify(next));
    return import(FS_URL).then(function (fs) {
      return fs.setDoc(fs.doc(db, 'users', user.uid), { goals: clean }, { merge: true });
    }).then(function () {
      G.goals = clean;
      paintGoals();
    }).catch(function (e) {
      console.error('save goals:', e);
      toast('Could not save: ' + (e && e.message ? e.message : e));
      throw e;
    });
  }
  function updateGoal(id, fn) {
    return saveGoals(G.goals.map(function (g) {
      if (g.id !== id) return g;
      var c = JSON.parse(JSON.stringify(g));
      fn(c);
      return c;
    }));
  }

  function goalCardHtml(item) {
    var g = item.g, p = item.p, now = new Date();
    var color = colorOf(g.color);
    var dl = deadlineInfo(g, now);
    var typeTag = TYPE_NAMES[g.type] || 'Goal';
    var status = p.complete ? (p.recurring ? '✓ Reached ' + (g.type === 'habit' ? 'this week' : periodWords(g)) : '🎉 Completed') : '';
    var extra = '';
    if (g.type === 'custom' && (g.milestones || []).length) {
      extra = '<div class="gl-ms">' + g.milestones.map(function (m, i) {
        return '<label><input type="checkbox" ' + (m.done ? 'checked ' : '') + 'onchange="GL.toggleStep(\'' + g.id + '\',' + i + ')"><span>' + esc(m.t) + '</span></label>';
      }).join('') + '</div>';
    }
    if (g.type === 'habit') {
      var today = new Date(); today.setHours(0, 0, 0, 0);
      var todayStr = dayStr(today);
      extra = '<div class="gl-days">' + weekDays(now).map(function (d, i) {
        var ds = dayStr(d), on = (g.checkins || []).indexOf(ds) >= 0, future = d > today;
        return '<button class="gl-day' + (on ? ' on' : '') + (ds === todayStr ? ' today' : '') + '"' + (future ? ' disabled' : '') +
          (on ? ' style="background:' + color + ';border-color:' + color + '"' : '') +
          ' onclick="GL.toggleDay(\'' + g.id + '\',\'' + ds + '\')" aria-label="' + ds + '">' + 'MTWTFSS'.charAt(i) + '</button>';
      }).join('') + '</div>';
    }
    if (g.type === 'counter') {
      extra = '<div class="gl-count">' +
        '<button class="gl-btn sm" onclick="GL.addCount(\'' + g.id + '\',1)">+1</button>' +
        '<button class="gl-btn sm" onclick="GL.addCount(\'' + g.id + '\',5)">+5</button>' +
        '<button class="gl-btn sm" onclick="GL.addCount(\'' + g.id + '\',10)">+10</button>' +
        '<button class="gl-btn ghost sm" onclick="GL.addCountPrompt(\'' + g.id + '\')">Add…</button>' +
        ((g.log || []).length ? '<button class="gl-btn ghost sm" onclick="GL.undoCount(\'' + g.id + '\')">Undo</button>' : '') + '</div>';
    }
    return '<div class="gl-goal' + (p.complete && !p.recurring ? ' done' : '') + '">' +
      '<div class="gl-goal-emoji" style="background:' + color + '22">' + esc(g.emoji || '🎯') + '</div>' +
      '<div class="gl-goal-main">' +
        '<div class="gl-goal-top"><div class="gl-goal-title">' + esc(g.title) + '</div>' +
          '<button class="gl-star' + (g.pinned ? ' on' : '') + '" title="Pin to the top" onclick="GL.togglePin(\'' + g.id + '\')">' + (g.pinned ? '★' : '☆') + '</button></div>' +
        '<div class="gl-bar"><div style="width:' + p.pct + '%;background:' + color + '"></div></div>' +
        '<div class="gl-meta"><span>' + esc(p.label) + '</span>' +
          (dl.text ? '<span class="' + (dl.late && !p.complete ? 'late' : '') + '">📅 ' + esc(dl.text) + '</span>' : '') +
          (status ? '<span style="color:' + color + '">' + status + '</span>' : '') +
          '<span>' + typeTag + '</span>' +
          (g.tag ? '<span class="gl-tagchip">' + esc(g.tag) + '</span>' : '') + '</div>' +
        extra +
        (g.notes ? '<div class="gl-goal-notes">' + esc(g.notes) + '</div>' : '') +
        '<div class="gl-goal-btns">' +
          '<button class="gl-btn ghost sm" onclick="GL.toggleDone(\'' + g.id + '\')">' + (g.done ? 'Reopen' : 'Mark done') + '</button>' +
          '<button class="gl-btn ghost sm" onclick="GL.editGoal(\'' + g.id + '\')">Edit</button>' +
          '<button class="gl-btn ghost sm" onclick="GL.deleteGoal(\'' + g.id + '\')">Delete</button>' +
        '</div>' +
      '</div></div>';
  }

  function filtersHtml(sorted) {
    if (G.goals.length < 3) return '';
    var tags = [];
    G.goals.forEach(function (g) { if (g.tag && tags.indexOf(g.tag) < 0) tags.push(g.tag); });
    var h = '<div class="gl-filters">';
    [['all', 'All'], ['active', 'Active'], ['done', 'Completed']].forEach(function (x) {
      h += '<button class="gl-chip' + (gfilter.status === x[0] && !gfilter.tag ? ' on' : '') + '" onclick="GL.setFilter(\'status\',\'' + x[0] + '\')">' + x[1] + '</button>';
    });
    tags.forEach(function (t) {
      h += '<button class="gl-chip' + (gfilter.tag === t ? ' on' : '') + '" onclick="GL.setFilter(\'tag\',\'' + esc(t) + '\')">' + esc(t) + '</button>';
    });
    return h + '</div>';
  }

  function paintGoals() {
    var body = $('gl-goals-body');
    if (!body) return;
    if (!window._glideologyUser) { body.innerHTML = ''; return; }
    if (!G.loaded) { body.innerHTML = '<div class="gl-empty">' + (G.loading ? 'Loading your goals…' : 'Your goals will show here ♡') + '</div>'; return; }
    var ctx = { now: new Date(), sessions: G.sessions, streak: computeStreaks(G.sessions.map(sessionDate).filter(Boolean), new Date()) };
    if (!G.goals.length) {
      body.innerHTML = '<div class="gl-empty">No goals yet. Set one and watch your progress fill up ✦<br><br><button class="gl-btn" onclick="GL.newGoal()">+ Set my first goal</button></div>';
      return;
    }
    var sorted = sortGoals(G.goals, ctx);
    var doneN = sorted.filter(function (x) { return x.p.complete && !x.p.recurring; }).length;
    var sub = $('gl-goals-sub');
    if (sub) sub.textContent = (sorted.length - doneN) + ' active · ' + doneN + ' completed';
    var shown = sorted.filter(function (x) {
      var isDone = x.p.complete && !x.p.recurring;
      if (gfilter.tag) return x.g.tag === gfilter.tag;
      if (gfilter.status === 'active') return !isDone;
      if (gfilter.status === 'done') return isDone;
      return true;
    });
    body.innerHTML = filtersHtml(sorted) + (shown.length ? shown.map(goalCardHtml).join('') : '<div class="gl-empty">No goals in this view ♡</div>');
  }

  function renderGoals() {
    ensureGoalsCard();
    var uid = window._glideologyUser ? window._glideologyUser.uid : null;
    if (!uid) { G.loaded = false; paintGoals(); return; }
    if (G.uid !== uid) { G.loaded = false; G.goals = []; G.sessions = []; }
    paintGoals();
    loadGoalData().then(function () { paintGoals(); });
  }

  function ensureGoalsCard() {
    if ($('gl-goals-card')) return;
    var anchor = $('prog-badges') || document.querySelector('#page-progress .main-grid-2col');
    if (!anchor) return;
    var card = document.createElement('div');
    card.id = 'gl-goals-card';
    card.className = 'section-card';
    card.style.marginBottom = '2rem';
    card.innerHTML = '<div class="gl-goals-head"><div><div class="card-title-serif">My goals ✦</div><div class="card-script-sm" id="gl-goals-sub">set your own targets</div></div>' +
      '<button class="gl-btn" onclick="GL.newGoal()">+ New goal</button></div><div id="gl-goals-body"></div>';
    anchor.parentNode.insertBefore(card, anchor);
  }

  /* ----- goal form (modal) ----- */
  function buildModal() {
    if ($('gl-modal')) return;
    var wrap = document.createElement('div');
    wrap.id = 'gl-modal';
    wrap.className = 'gl-modal';
    wrap.setAttribute('onclick', 'GL.closeModal()');
    wrap.innerHTML =
      '<div class="gl-modal-box" onclick="event.stopPropagation()">' +
      '<button class="gl-x" onclick="GL.closeModal()">✕</button>' +
      '<div class="gl-modal-title" id="gl-modal-title">New goal ✦</div>' +
      '<div class="gl-help">Make it yours: pick a type, name it, add a deadline, and choose how it looks.</div>' +
      '<div id="gl-templates-wrap"><label class="gl-label">Quick start (optional)</label><div class="gl-chips" id="gl-templates" style="margin:0"></div></div>' +
      '<label class="gl-label">What kind of goal?</label>' +
      '<div class="gl-chips" style="margin:0" id="gl-types">' +
        TYPES.map(function (t) { return '<button class="gl-chip" data-t="' + t + '" onclick="GL.pickType(\'' + t + '\')">' + TYPE_LABELS[t] + '</button>'; }).join('') + '</div>' +
      '<label class="gl-label" for="gl-title">Name your goal</label>' +
      '<input class="gl-input" id="gl-title" maxlength="60" placeholder="e.g. Land my first Double Axel">' +

      '<div id="gl-f-score"><label class="gl-label" for="gl-element">Which element?</label>' +
        '<input class="gl-input" id="gl-element" list="gl-element-list" placeholder="e.g. Triple Loop (leave empty for any)">' +
        '<div class="gl-two"><div><label class="gl-label" for="gl-score-mode">How?</label><select class="gl-input" id="gl-score-mode" onchange="GL.pickMode()">' +
          '<option value="target">Reach a target score</option><option value="improve">Improve my best score by…</option></select></div>' +
        '<div><label class="gl-label" for="gl-target-score" id="gl-target-score-label">Target score (1 to 100)</label>' +
          '<input class="gl-input" id="gl-target-score" type="number" min="1" max="100" value="80"></div></div>' +
        '<div class="gl-help">It counts your best saved score for this element in Glideology.</div></div>' +

      '<div id="gl-f-skill"><label class="gl-label" for="gl-skill">Which skill?</label>' +
        '<input class="gl-input" id="gl-skill" list="gl-skill-list" placeholder="e.g. Landing">' +
        '<label class="gl-label" for="gl-element3">Only for one element? (optional)</label>' +
        '<input class="gl-input" id="gl-element3" list="gl-element-list" placeholder="e.g. Camel spin">' +
        '<label class="gl-label" for="gl-target-skill">Target score (1 to 100)</label>' +
        '<input class="gl-input" id="gl-target-skill" type="number" min="1" max="100" value="75">' +
        '<div class="gl-help">The AI scores skills like Entry edge or Landing. This tracks your best score for that skill.</div></div>' +

      '<div id="gl-f-sessions"><div class="gl-two"><div><label class="gl-label" for="gl-target-sessions">How many sessions?</label>' +
        '<input class="gl-input" id="gl-target-sessions" type="number" min="1" max="50" value="2"></div>' +
        '<div><label class="gl-label" for="gl-period">How often?</label><select class="gl-input" id="gl-period">' +
          '<option value="week">Every week</option><option value="month">Every month</option><option value="total">In total, from today</option></select></div></div>' +
        '<label class="gl-label" for="gl-element2">Only for one element? (optional)</label>' +
        '<input class="gl-input" id="gl-element2" list="gl-element-list" placeholder="e.g. Camel spin">' +
        '<div class="gl-help">A session counts when you save it to Progress.</div></div>' +

      '<div id="gl-f-streak"><label class="gl-label" for="gl-target-streak">How many weeks in a row?</label>' +
        '<input class="gl-input" id="gl-target-streak" type="number" min="1" max="52" value="4">' +
        '<div class="gl-help">A week with at least one saved session counts. Miss a whole week and the streak starts again.</div></div>' +

      '<div id="gl-f-habit"><label class="gl-label" for="gl-target-habit">How many days a week?</label>' +
        '<input class="gl-input" id="gl-target-habit" type="number" min="1" max="7" value="3">' +
        '<div class="gl-help">You tick the days you do it on the goal card. The week starts again every Monday.</div></div>' +

      '<div id="gl-f-counter"><div class="gl-two"><div><label class="gl-label" for="gl-target-count">Target amount</label>' +
        '<input class="gl-input" id="gl-target-count" type="number" min="1" max="1000000" value="100"></div>' +
        '<div><label class="gl-label" for="gl-unit">What are you counting?</label>' +
        '<input class="gl-input" id="gl-unit" maxlength="20" placeholder="e.g. skips, minutes, landings"></div></div>' +
        '<label class="gl-label" for="gl-count-now">Where are you now?</label>' +
        '<input class="gl-input" id="gl-count-now" type="number" min="0" max="1000000" value="0">' +
        '<div class="gl-help">Use the +1, +5 and +10 buttons on the goal card to add progress.</div></div>' +

      '<div id="gl-f-custom"><label class="gl-label" for="gl-steps">Steps (one per line, optional)</label>' +
        '<textarea class="gl-input" id="gl-steps" rows="5" maxlength="900" placeholder="Stretch every day&#10;Hold the position for 10 seconds&#10;Try it with my coach"></textarea>' +
        '<div class="gl-help">You tick the steps off yourself. With no steps, you simply mark the goal done.</div></div>' +

      '<label class="gl-label" for="gl-tag">Label (optional)</label>' +
      '<select class="gl-input" id="gl-tag"><option value="">No label</option>' + TAGS.map(function (t) { return '<option>' + t + '</option>'; }).join('') + '</select>' +
      '<label class="gl-label" for="gl-deadline">Deadline (optional)</label>' +
      '<input class="gl-input" id="gl-deadline" type="date">' +
      '<label class="gl-label">Pick an emoji</label><div class="gl-emojis" id="gl-emojis"></div>' +
      '<input class="gl-input" id="gl-emoji-custom" maxlength="8" placeholder="…or type any emoji you like" style="margin-top:.5rem" oninput="GL.customEmoji(this.value)">' +
      '<label class="gl-label">Pick a colour</label><div class="gl-emojis" id="gl-colors"></div>' +
      '<label class="gl-label" for="gl-notes">Notes (optional)</label>' +
      '<textarea class="gl-input" id="gl-notes" rows="2" maxlength="300" placeholder="Why does this goal matter to you?"></textarea>' +
      '<div class="gl-err" id="gl-err"></div>' +
      '<div class="gl-actions" style="margin-top:.6rem"><button class="gl-btn" onclick="GL.saveGoal()">Save goal</button><button class="gl-btn ghost" onclick="GL.closeModal()">Cancel</button></div>' +
      '</div>' +
      '<datalist id="gl-element-list">' + ELEMENT_SUGGESTIONS.map(function (x) { return '<option value="' + esc(x) + '">'; }).join('') + '</datalist>' +
      '<datalist id="gl-skill-list">' + SKILL_SUGGESTIONS.map(function (x) { return '<option value="' + esc(x) + '">'; }).join('') + '</datalist>';
    document.body.appendChild(wrap);
    $('gl-templates').innerHTML = TEMPLATES.map(function (t, i) {
      return '<button class="gl-chip" onclick="GL.useTemplate(' + i + ')">' + esc(t.label) + '</button>';
    }).join('');
  }

  function paintFormChoices() {
    var customEmoji = EMOJIS.indexOf(form.emoji) < 0;
    $('gl-emojis').innerHTML = EMOJIS.map(function (e) {
      return '<button class="gl-emoji' + (e === form.emoji ? ' on' : '') + '" onclick="GL.pickEmoji(\'' + e + '\')">' + e + '</button>';
    }).join('');
    if (customEmoji && document.activeElement !== $('gl-emoji-custom')) $('gl-emoji-custom').value = form.emoji;
    var isHex = Object.keys(COLORS).every(function (k) { return k !== form.color; });
    $('gl-colors').innerHTML = Object.keys(COLORS).map(function (k) {
      return '<button class="gl-sw' + (k === form.color ? ' on' : '') + '" style="background:' + COLORS[k] + '" aria-label="' + k + '" onclick="GL.pickColor(\'' + k + '\')"></button>';
    }).join('') + '<input type="color" class="gl-color-in" id="gl-color-custom" value="' + colorOf(form.color) + '" title="Pick any colour" oninput="GL.pickColorHex(this.value)">';
    Array.prototype.forEach.call(document.querySelectorAll('#gl-types .gl-chip'), function (b) {
      b.classList.toggle('on', b.getAttribute('data-t') === form.type);
    });
    TYPES.forEach(function (t) {
      var el = $('gl-f-' + t);
      if (el) el.style.display = (t === form.type) ? 'block' : 'none';
    });
    var lab = $('gl-target-score-label');
    if (lab) lab.textContent = $('gl-score-mode').value === 'improve' ? 'Points to improve by' : 'Target score (1 to 100)';
  }

  function fillForm(p) {
    p = p || {};
    form.type = p.type || 'score';
    form.emoji = p.emoji || '🎯';
    form.color = p.color || 'rose';
    $('gl-title').value = p.title || '';
    $('gl-element').value = (p.type === 'score' ? p.element : '') || '';
    $('gl-score-mode').value = p.mode === 'improve' ? 'improve' : 'target';
    $('gl-target-score').value = p.type === 'score' ? (p.mode === 'improve' ? (p.improveBy || 5) : (p.target || 80)) : 80;
    $('gl-skill').value = (p.type === 'skill' ? p.skill : '') || '';
    $('gl-element3').value = (p.type === 'skill' ? p.element : '') || '';
    $('gl-target-skill').value = (p.type === 'skill' && p.target) ? p.target : 75;
    $('gl-target-sessions').value = (p.type === 'sessions' && p.target) ? p.target : 2;
    $('gl-period').value = p.period || 'week';
    $('gl-element2').value = (p.type === 'sessions' ? p.element : '') || '';
    $('gl-target-streak').value = (p.type === 'streak' && p.target) ? p.target : 4;
    $('gl-target-habit').value = (p.type === 'habit' && p.target) ? p.target : 3;
    $('gl-target-count').value = (p.type === 'counter' && p.target) ? p.target : 100;
    $('gl-unit').value = (p.type === 'counter' ? p.unit : '') || '';
    $('gl-count-now').value = (p.type === 'counter' && p.count) ? p.count : 0;
    $('gl-steps').value = Array.isArray(p.milestones) ? p.milestones.map(function (m) { return m.t; }).join('\n') : (p.milestones || '');
    $('gl-tag').value = p.tag || '';
    $('gl-deadline').value = p.deadline || '';
    $('gl-notes').value = p.notes || '';
    $('gl-emoji-custom').value = '';
    $('gl-err').textContent = '';
    paintFormChoices();
  }

  function openModal(title, preset, showTemplates) {
    if (!window._glideologyUser) {
      toast('Please sign in first ♡');
      var am = $('auth-modal'); if (am) am.style.display = 'flex';
      return;
    }
    buildModal();
    $('gl-modal-title').textContent = title;
    $('gl-templates-wrap').style.display = showTemplates ? 'block' : 'none';
    fillForm(preset);
    $('gl-modal').classList.add('open');
  }

  function newId() { return 'g' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

  function readForm(old) {
    var t = form.type;
    var title = $('gl-title').value.trim();
    var g = { type: t, emoji: form.emoji, color: form.color, tag: $('gl-tag').value, deadline: $('gl-deadline').value || '', notes: $('gl-notes').value.trim().slice(0, 300) };
    if (t === 'score') {
      g.element = $('gl-element').value.trim().slice(0, 60);
      var n = Number($('gl-target-score').value);
      if ($('gl-score-mode').value === 'improve') {
        if (!(n >= 1 && n <= 99)) return { error: 'Choose between 1 and 99 points to improve by.' };
        g.mode = 'improve'; g.improveBy = n;
        var sameBase = old && old.mode === 'improve' && normEl(old.element) === normEl(g.element) && old.baseline != null;
        g.baseline = sameBase ? old.baseline : bestScore(G.sessions, g.element);
        g.target = Math.min(100, g.baseline + n);
        if (!title) title = 'Improve ' + (g.element || 'my best score') + ' by ' + n + ' points';
      } else {
        g.target = n;
        if (!(g.target >= 1 && g.target <= 100)) return { error: 'Choose a target score between 1 and 100.' };
        if (!title) title = 'Reach ' + g.target + (g.element ? ' on ' + g.element : '');
      }
    } else if (t === 'skill') {
      g.skill = $('gl-skill').value.trim().slice(0, 40);
      g.element = $('gl-element3').value.trim().slice(0, 60);
      g.target = Number($('gl-target-skill').value);
      if (!g.skill) return { error: 'Which skill do you want to improve? (for example Landing)' };
      if (!(g.target >= 1 && g.target <= 100)) return { error: 'Choose a target score between 1 and 100.' };
      if (!title) title = 'Reach ' + g.target + ' for ' + g.skill.toLowerCase();
    } else if (t === 'sessions') {
      g.target = Number($('gl-target-sessions').value);
      g.period = $('gl-period').value;
      g.element = $('gl-element2').value.trim().slice(0, 60);
      if (!(g.target >= 1 && g.target <= 50)) return { error: 'Choose between 1 and 50 sessions.' };
      if (!title) title = 'Save ' + g.target + ' session' + (g.target === 1 ? '' : 's') + (g.period === 'week' ? ' a week' : g.period === 'month' ? ' a month' : '');
    } else if (t === 'streak') {
      g.target = Number($('gl-target-streak').value);
      if (!(g.target >= 1 && g.target <= 52)) return { error: 'Choose between 1 and 52 weeks.' };
      if (!title) title = 'Build a ' + g.target + '-week streak';
    } else if (t === 'habit') {
      g.target = Number($('gl-target-habit').value);
      if (!(g.target >= 1 && g.target <= 7)) return { error: 'Choose between 1 and 7 days a week.' };
      if (!title) return { error: 'Please name your habit (for example Stretch).' };
      g.checkins = (old && old.checkins) || [];
    } else if (t === 'counter') {
      g.target = Number($('gl-target-count').value);
      g.unit = $('gl-unit').value.trim().slice(0, 20) || 'times';
      var now = Number($('gl-count-now').value);
      if (!(g.target >= 1 && g.target <= 1000000)) return { error: 'Choose a target between 1 and 1,000,000.' };
      if (!(now >= 0 && now <= 1000000)) return { error: 'Your starting amount must be 0 or more.' };
      g.count = now;
      g.log = (old && old.type === 'counter' && Number(old.count) === now) ? (old.log || []) : [];
      if (!title) title = 'Reach ' + g.target + ' ' + g.unit;
    } else {
      var lines = $('gl-steps').value.split('\n').map(function (x) { return x.trim().slice(0, 80); }).filter(Boolean).slice(0, 12);
      g.milestones = lines.map(function (x) { return { t: x, done: false }; });
      if (!title) return { error: 'Please give your goal a name.' };
    }
    g.title = title.slice(0, 60);
    return { goal: g };
  }

  /* ----- public actions used by the page ----- */
  var GL = {
    /* learn page */
    setTab: function (t) { learn.tab = t; learn.cat = 'All'; learn.q = ''; renderLearn(); },
    setCat: function (c) { learn.cat = c; renderLearn(); },
    setSearch: function (v) { learn.q = v; renderLearn(true); },
    tryElement: function (i) {
      var name = ELEMENTS[i].name;
      window.showPage('feedback');
      var pills = Array.prototype.slice.call(document.querySelectorAll('.element-pills .epill'));
      var want = name.toLowerCase();
      var pill = pills.filter(function (p) { return normEl(p.textContent) === want; })[0] ||
                 pills.filter(function (p) { return normEl(p.textContent).indexOf(want) >= 0 || want.indexOf(normEl(p.textContent)) >= 0 && normEl(p.textContent).length > 3; })[0];
      if (pill) { pill.click(); toast(name + ' selected ♡ now upload your video'); }
      else toast('Pick the closest element, then upload your video ♡');
    },
    goalForElement: function (i) {
      var e = ELEMENTS[i];
       openModal('Make it a goal ✦', e.goalPreset || { type: 'score', title: 'Get confident with ' + e.name, element: e.name, target: 70, emoji: e.cat === 'Spins' ? '❄️' : '⛸️', color: 'rose', tag: e.cat === 'Skills' ? 'Skills' : e.cat }, false);
    },
    goalForDrill: function (i) {
      var d = DRILLS[i];
      openModal('Add to my goals ✦', { type: 'habit', title: 'Do ' + d.name.toLowerCase(), target: 3, emoji: '🩰', color: 'sage', tag: (d.cat === 'Flexibility' || d.cat === 'Strength' || d.cat === 'Cardio' || d.cat === 'Warm-up') ? (d.cat === 'Flexibility' ? 'Flexibility' : 'Fitness') : 'Fitness', notes: 'Off-ice training: ' + d.name }, false);
    },

    /* goals */
       /* add to home screen */
    showInstall: function () {
      buildInstallUi(); refreshInstallUi();
      var b = $('gl-install-banner'); if (b) b.classList.remove('show');
      $('gl-install-modal').classList.add('open');
    },
    closeInstall: function () { var m = $('gl-install-modal'); if (m) m.classList.remove('open'); },
    closeInstallBanner: function () { var b = $('gl-install-banner'); if (b) b.classList.remove('show'); rememberDismiss(); },
    installNow: function (fromModal) {
      if (deferredInstall) {
        var ev = deferredInstall;
        ev.prompt();
        Promise.resolve(ev.userChoice).then(function (r) {
          deferredInstall = null;
          GL.closeInstall();
          var b = $('gl-install-banner'); if (b) b.classList.remove('show');
          if (r && r.outcome === 'accepted') toast('Glideology is installing ♡');
          else rememberDismiss();
          refreshInstallUi();
        });
      } else GL.showInstall();
    },
     newGoal: function () { form.id = null; openModal('New goal ✦', {}, true); },
    editGoal: function (id) {
      var g = G.goals.filter(function (x) { return x.id === id; })[0];
      if (!g) return;
      form.id = id;
      openModal('Edit goal ✦', g, false);
    },
    closeModal: function () { var m = $('gl-modal'); if (m) m.classList.remove('open'); },
    pickType: function (t) { form.type = t; paintFormChoices(); },
    pickMode: function () { paintFormChoices(); },
    pickEmoji: function (e) { form.emoji = e; $('gl-emoji-custom').value = ''; paintFormChoices(); },
    customEmoji: function (v) { v = String(v || '').trim(); if (v) { form.emoji = v; paintFormChoices(); } },
    pickColor: function (c) { form.color = c; paintFormChoices(); },
    pickColorHex: function (hex) { form.color = hex; Array.prototype.forEach.call(document.querySelectorAll('#gl-colors .gl-sw'), function (b) { b.classList.remove('on'); }); },
    useTemplate: function (i) { fillForm(TEMPLATES[i].p); },
    setFilter: function (kind, val) {
      if (kind === 'tag') { gfilter.tag = val; }
      else { gfilter.status = val; gfilter.tag = ''; }
      paintGoals();
    },
    saveGoal: function () {
      var oldG = form.id ? (G.goals.filter(function (x) { return x.id === form.id; })[0] || null) : null;
      var r = readForm(oldG);
      if (r.error) { $('gl-err').textContent = r.error; return; }
      var g = r.goal;
      var list = G.goals.slice();
      if (form.id) {
        var old = oldG || {};
        g.id = form.id;
        g.createdAt = old.createdAt || new Date().toISOString();
        g.done = !!old.done;
        g.pinned = !!old.pinned;
        if (g.type === 'custom') {
          var prev = {};
          (old.milestones || []).forEach(function (m) { prev[m.t] = !!m.done; });
          g.milestones = g.milestones.map(function (m) { return { t: m.t, done: !!prev[m.t] }; });
        }
        list = list.map(function (x) { return x.id === form.id ? g : x; });
      } else {
        if (list.length >= 20) { $('gl-err').textContent = 'You can have up to 20 goals. Delete one to add another.'; return; }
        g.id = newId();
        g.createdAt = new Date().toISOString();
        g.done = false;
        g.pinned = false;
        list.push(g);
      }
      saveGoals(list).then(function () {
        GL.closeModal();
        toast('Goal saved ♡');
      }).catch(function () {});
    },
    toggleDone: function (id) {
      updateGoal(id, function (c) { c.done = !c.done; c.doneAt = c.done ? new Date().toISOString() : ''; }).catch(function () {});
    },
    togglePin: function (id) { updateGoal(id, function (c) { c.pinned = !c.pinned; }).catch(function () {}); },
    toggleStep: function (id, idx) {
      updateGoal(id, function (c) { c.milestones[idx].done = !c.milestones[idx].done; }).catch(function () {});
    },
    toggleDay: function (id, ds) {
      updateGoal(id, function (c) {
        var list = c.checkins || [];
        var i = list.indexOf(ds);
        if (i >= 0) list.splice(i, 1); else list.push(ds);
        var cutoff = new Date(); cutoff.setDate(cutoff.getDate() - 120);
        var cs = dayStr(cutoff);
        c.checkins = list.filter(function (x) { return x >= cs; });
      }).catch(function () {});
    },
    addCount: function (id, n) {
      n = Number(n);
      if (!(n > 0)) return;
      updateGoal(id, function (c) {
        c.count = Math.min(1000000, (Number(c.count) || 0) + n);
        c.log = (c.log || []).concat([{ d: new Date().toISOString(), n: n }]).slice(-50);
      }).catch(function () {});
    },
    addCountPrompt: function (id) {
      var v = window.prompt('How many do you want to add?', '1');
      if (v === null) return;
      var n = Math.floor(Number(v));
      if (!(n > 0)) { toast('Please enter a number above 0 ♡'); return; }
      GL.addCount(id, n);
    },
    undoCount: function (id) {
      updateGoal(id, function (c) {
        var log = c.log || [];
        var last = log.pop();
        if (last) c.count = Math.max(0, (Number(c.count) || 0) - last.n);
        c.log = log;
      }).catch(function () {});
    },
    deleteGoal: function (id) {
      var g = G.goals.filter(function (x) { return x.id === id; })[0];
      if (!g) return;
      if (!window.confirm('Delete "' + g.title + '"?')) return;
      saveGoals(G.goals.filter(function (x) { return x.id !== id; })).catch(function () {});
    }
  };
  window.GL = GL;

  // exposed so the logic can be tested
  window.GlideologyFeatures = {
    goalProgress: goalProgress, computeStreaks: computeStreaks, deadlineInfo: deadlineInfo,
    sortGoals: sortGoals, weekIndex: weekIndex, bestScore: bestScore, dayStr: dayStr, weekDays: weekDays, ELEMENTS: ELEMENTS, DRILLS: DRILLS
  };

   /* ---------------- "ADD TO HOME SCREEN" PROMPT ---------------- */
  var INSTALL_KEY = 'gl-install-dismissed';
  var SHARE_SVG = '<svg class="gl-inline-ico" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1E2D4A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3"/><path d="M8 7l4-4 4 4"/><path d="M5 11v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8"/></svg>';

  function isStandalone() {
    try { return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true; }
    catch (e) { return false; }
  }
  function detectPlatform() {
    var ua = navigator.userAgent || '';
    var ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    var android = /Android/.test(ua);
    var edge = /Edg|EdgA|EdgiOS/.test(ua);
    return {
      ios: ios, android: android, edge: edge,
      firefox: /Firefox|FxiOS/.test(ua),
      chrome: /Chrome|CriOS/.test(ua) && !edge,
      safari: /Safari/.test(ua) && !/Chrome|CriOS|FxiOS|EdgiOS|Android/.test(ua),
      mac: /Macintosh/.test(ua) && !ios
    };
  }
  function recentlyDismissed() {
    try { var t = Number(localStorage.getItem(INSTALL_KEY)); return !!t && (Date.now() - t) < 14 * 86400000; }
    catch (e) { return false; }
  }
  function rememberDismiss() { try { localStorage.setItem(INSTALL_KEY, String(Date.now())); } catch (e) {} }

  function installStepsHtml(pf) {
    var steps;
    if (pf.ios) {
      steps = ['Tap the <b>Share</b> button ' + SHARE_SVG + ' ' + (pf.safari ? 'at the bottom of Safari (on an iPad it is at the top).' : 'in your browser (the square with an arrow).'),
               'Scroll down and tap <b>Add to Home Screen</b>.',
               'Tap <b>Add</b>. Glideology now sits on your home screen like an app ♡'];
      if (!pf.safari) steps.unshift('If you do not see it, open <b>glideology.ai</b> in <b>Safari</b> first. That works best on iPhone.');
    } else if (pf.android) {
      steps = deferredInstall ? ['Tap the <b>Install</b> button below.', 'Confirm, and Glideology appears on your home screen ♡']
        : ['Tap the <b>⋮ menu</b> at the top right of Chrome.', 'Tap <b>Install app</b> (or <b>Add to Home screen</b>).', 'Tap <b>Install</b>. Glideology appears on your home screen ♡'];
    } else if (pf.safari && pf.mac) {
      steps = ['In the menu bar choose <b>File</b>, then <b>Add to Dock…</b> (Safari 17 or newer).', 'Click <b>Add</b>. Glideology opens like its own app ♡'];
    } else if (pf.firefox) {
      steps = ['Firefox on a computer cannot install web apps.', 'Try <b>Chrome</b>, <b>Edge</b> or <b>Safari</b>, or open Glideology on your phone and add it to the home screen there ♡'];
    } else if (pf.chrome || pf.edge) {
      steps = deferredInstall ? ['Click the <b>Install</b> button below.', 'Confirm, and Glideology opens in its own window ♡']
        : ['Click the <b>install icon</b> on the right side of the address bar, or open the browser menu and choose <b>Install Glideology</b>.', 'Confirm, and Glideology opens in its own window ♡'];
    } else {
      steps = ['Open your browser menu or the Share button.', 'Choose <b>Add to Home Screen</b> (or <b>Install app</b>).', 'Glideology then opens like an app ♡'];
    }
    return '<ol class="gl-steps2">' + steps.map(function (x) { return '<li><span>' + x + '</span></li>'; }).join('') + '</ol>';
  }

  function buildInstallUi() {
    if ($('gl-install-banner')) return;
    var b = document.createElement('div');
    b.id = 'gl-install-banner';
    b.className = 'gl-banner';
    b.setAttribute('role', 'dialog');
    b.setAttribute('aria-label', 'Add Glideology to your home screen');
    b.innerHTML = '<img class="gl-banner-icon" src="icon-192.png" alt="" onerror="this.style.display=\'none\'">' +
      '<div class="gl-banner-text"><b>Get Glideology on your home screen</b><span>Open it like an app, no browser bars ♡</span></div>' +
      '<button class="gl-btn sm" id="gl-install-btn" onclick="GL.installNow()">How?</button>' +
      '<button class="gl-banner-x" aria-label="Close" onclick="GL.closeInstallBanner()">✕</button>';
    document.body.appendChild(b);

    var m = document.createElement('div');
    m.id = 'gl-install-modal';
    m.className = 'gl-modal';
    m.setAttribute('onclick', 'GL.closeInstall()');
    m.innerHTML = '<div class="gl-modal-box" onclick="event.stopPropagation()">' +
      '<button class="gl-x" onclick="GL.closeInstall()">✕</button>' +
      '<div class="gl-modal-title">Add Glideology to your home screen ✦</div>' +
      '<div class="gl-perks">Opens full screen like an app · quick to reach · no app store needed</div>' +
      '<div id="gl-install-steps"></div>' +
      '<div class="gl-actions" style="margin-top:1.2rem"><button class="gl-btn" id="gl-install-go" style="display:none" onclick="GL.installNow(true)">Install</button>' +
      '<button class="gl-btn ghost" onclick="GL.closeInstall()">Got it</button></div></div>';
    document.body.appendChild(m);
  }

  function refreshInstallUi() {
    var btn = $('gl-install-btn');
    if (btn) btn.textContent = deferredInstall ? 'Install' : 'How?';
    var go = $('gl-install-go');
    if (go) go.style.display = deferredInstall ? 'inline-block' : 'none';
    var st = $('gl-install-steps');
    if (st) st.innerHTML = installStepsHtml(detectPlatform());
  }
  window.__glInstallRefresh = function () { buildInstallUi(); refreshInstallUi(); };

  function showInstallBanner() {
    if (isStandalone() || recentlyDismissed()) return;
    buildInstallUi(); refreshInstallUi();
    var open = document.querySelector('.gl-modal.open');
    if (open) return;
    $('gl-install-banner').classList.add('show');
  }

  function initInstall() {
    if (isStandalone()) return;                          // already installed: say nothing
    buildInstallUi(); refreshInstallUi();
    // a link in the phone menu
    var mm = $('mobile-menu');
    if (mm && !mm.querySelector('[data-gl-install]')) {
      var links = Array.prototype.slice.call(mm.querySelectorAll('a'));
      var mk = links.filter(function (x) { return x.textContent.trim().toLowerCase() === 'marketplace'; })[0];
      if (mk) {
        var c = mk.cloneNode(true);
        c.setAttribute('onclick', 'GL.showInstall();closeMobileMenu()');
        c.setAttribute('data-gl-install', '1');
        c.textContent = '📲 Get the app';
        mk.parentNode.appendChild(c);
      }
    }
    // a small link in the footer
    var f = document.querySelector('footer');
    if (f && !f.querySelector('[data-gl-install]')) {
      var d = document.createElement('div');
      d.setAttribute('data-gl-install', '1');
      d.style.cssText = 'flex-basis:100%;width:100%;text-align:center;padding-top:.8rem;font-size:.8rem';
      d.innerHTML = '<a href="#" style="color:var(--rose,#C87A8A);text-decoration:none" onclick="GL.showInstall();return false">📲 Add Glideology to your home screen</a>';
      f.appendChild(d);
    }
    // the friendly banner: only where it is useful (phones, tablets, or when the browser can install it)
    var pf = detectPlatform();
    var delay = typeof window.__glInstallDelay === 'number' ? window.__glInstallDelay : 7000;
    setTimeout(function () {
      if (pf.ios || pf.android || deferredInstall) showInstallBanner();
    }, delay);
  }
   /* ---------------- start up ---------------- */
  function onPage(id) {
    if (id === 'learn') renderLearn();
    if (id === 'progress') renderGoals();
  }

  function boot() {
    addStyles();
    addNavLinks();
    buildLearnPage();
    ensureGoalsCard();

       initInstall();
     var orig = window.showPage;
    if (typeof orig === 'function') {
      window.showPage = function (id) {
        var r = orig.apply(this, arguments);
        try { onPage(id); } catch (e) { console.warn('features:', e); }
        return r;
      };
    }

    // follow sign-in / sign-out
    var lastUid = undefined;
    setInterval(function () {
      var u = window._glideologyUser ? window._glideologyUser.uid : null;
      if (u !== lastUid) {
        lastUid = u;
        G.loaded = false; G.uid = null;
        if (activePageId() === 'progress') renderGoals();
      }
    }, 1200);

    if (activePageId() === 'progress') renderGoals();
    if (activePageId() === 'learn') renderLearn();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
