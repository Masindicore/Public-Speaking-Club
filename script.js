document.addEventListener('DOMContentLoaded', () => {
  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const topPos = Math.max(0, targetElement.offsetTop - 80);
        window.scrollTo({
          top: topPos,
          behavior: 'smooth'
        });
      }
    });
  });

  // Join button functionality
  const joinBtn = document.getElementById('joinBtn');
  const joinForm = document.getElementById('joinForm');
  const cancelBtn = document.getElementById('cancelBtn');
  const membershipForm = document.getElementById('membershipForm');

  if (joinBtn && joinForm) {
    joinBtn.addEventListener('click', () => {
      joinForm.style.display = 'block';
      const topOffset = Math.max(0, joinForm.offsetTop - 100);
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth'
      });
    });
  }

  if (cancelBtn && joinForm) {
    cancelBtn.addEventListener('click', () => {
      joinForm.style.display = 'none';
    });
  }

  if (membershipForm && joinForm) {
    membershipForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you for your interest! We will contact you soon.');
      joinForm.style.display = 'none';
      membershipForm.reset();
    });
  }

  // Calendar functionality
  const eventTypes = {
    'dot-blue': 'Workshop Session',
    'dot-green': 'Practice Session',
    'dot-yellow': 'Guest Speaker',
    'dot-purple': 'Competition',
    'dot-gray': 'Social Event',
    'dot-brown': 'Planning Meeting',
    'dot-red': 'Special Event'
  };

  function generateCalendar(containerId, month, year) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = '';

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // Empty cells before first day
    for (let i = 0; i < firstDay; i++) {
      const emptyDay = document.createElement('div');
      emptyDay.className = 'calendar-day';
      container.appendChild(emptyDay);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dayElement = document.createElement('div');
      dayElement.className = 'calendar-day';
      dayElement.textContent = day;

      const eventKeys = Object.keys(eventTypes);
      const randomEvent = eventKeys[Math.floor(Math.random() * eventKeys.length)];

      const dot = document.createElement('div');
      dot.className = `calendar-dot ${randomEvent}`;
      dayElement.appendChild(dot);

      // Tooltip on hover
      dayElement.addEventListener('mouseenter', (e) => {
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.textContent = `${month + 1}/${day}/${year}: ${eventTypes[randomEvent]}`;

        // Keep tooltip in viewport
        const x = Math.min(e.pageX + 10, window.innerWidth - 200);
        const y = Math.min(e.pageY + 10, window.innerHeight - 50);
        tooltip.style.left = `${x}px`;
        tooltip.style.top = `${y}px`;

        document.body.appendChild(tooltip);
        dayElement.tooltip = tooltip;
      });

      dayElement.addEventListener('mousemove', (e) => {
        if (dayElement.tooltip) {
          const x = Math.min(e.pageX + 10, window.innerWidth - 200);
          const y = Math.min(e.pageY + 10, window.innerHeight - 50);
          dayElement.tooltip.style.left = `${x}px`;
          dayElement.tooltip.style.top = `${y}px`;
        }
      });

      dayElement.addEventListener('mouseleave', () => {
        if (dayElement.tooltip) {
          document.body.removeChild(dayElement.tooltip);
          dayElement.tooltip = null;
        }
      });

      container.appendChild(dayElement);
    }
  }

  // Generate calendars for Oct, Nov, Dec 2025
  generateCalendar('october-calendar', 9, 2025);
  generateCalendar('november-calendar', 10, 2025);
  generateCalendar('december-calendar', 11, 2025);

  // Committee member modal
  const memberModal = document.getElementById('memberModal');
  const closeModal = document.getElementById('closeModal');
  const memberName = document.getElementById('memberName');
  const memberImage = document.getElementById('memberImage');
  const memberRole = document.getElementById('memberRole');
  const memberBio = document.getElementById('memberBio');

  const committeeMembers = {
    1: {
      name: "Alex Johnson",
      role: "President",
      bio: "Alex is a senior majoring in Communications with a passion for public speaking. They have won several speech competitions and enjoy mentoring new members.",
      image: "https://placehold.co/300x200?text=Alex+Johnson"
    },
    2: {
      name: "Maria Garcia",
      role: "Vice President",
      bio: "Maria is a Business major who believes effective communication is key to success. She organizes our weekly practice sessions and special events.",
      image: "https://placehold.co/300x200?text=Maria+Garcia"
    },
    3: {
      name: "David Chen",
      role: "Workshop Coordinator",
      bio: "David is a Psychology student who specializes in overcoming public speaking anxiety. He designs our skill-building workshops.",
      image: "https://placehold.co/300x200?text=David+Chen"
    },
    4: {
      name: "Sarah Williams",
      role: "Social Media Manager",
      bio: "Sarah keeps our community engaged online and promotes our events across campus. She's a Digital Marketing major.",
      image: "https://placehold.co/300x200?text=Sarah+Williams"
    },
    5: {
      name: "James Wilson",
      role: "Treasurer",
      bio: "James manages our club budget and fundraising efforts. He's an Accounting major with a surprising talent for impromptu speaking.",
      image: "https://placehold.co/300x200?text=James+Wilson"
    },
    6: {
      name: "Emily Davis",
      role: "Event Coordinator",
      bio: "Emily plans our special events and competitions. She's known for her engaging storytelling abilities.",
      image: "https://placehold.co/300x200?text=Emily+Davis"
    }
  };

  document.querySelectorAll('.committee-member').forEach(member => {
    member.addEventListener('click', () => {
      const memberId = member.getAttribute('data-member');
      const memberData = committeeMembers[memberId];
      if (!memberData || !memberModal || !memberName) return;

      memberName.textContent = memberData.name;
      memberRole.textContent = memberData.role;
      memberBio.textContent = memberData.bio;
      memberImage.src = memberData.image.trim(); // Extra safety
      memberImage.alt = memberData.name;

      memberModal.style.display = 'flex';
    });
  });

  if (closeModal && memberModal) {
    closeModal.addEventListener('click', () => {
      memberModal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
      if (e.target === memberModal) {
        memberModal.style.display = 'none';
      }
    });
  }

  // Header scroll shadow effect
  const header = document.querySelector('header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 100) {
        header.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
      } else {
        header.style.boxShadow = 'none';
      }
    });
  }
});