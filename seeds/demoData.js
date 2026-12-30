// Fictional people for local development. Every account uses the same password.
module.exports.password='demo1234'

module.exports.students=['demo_student','riya_s','arjun_k','meera_p']

module.exports.tutors=[
    {
        username: 'demo_tutor', title: 'Ananya Sharma', subjects: ['Maths','Physics'], price: 2500,
        address: '12 Lake View Road', city: 'Kolkata',
        description: 'M.Sc. in Mathematics with 8 years of teaching experience. I help class 9-12 students build strong basics and prepare for board exams.',
        reviews: [['demo_student',5,'Explains every step patiently. My maths marks went up a lot!'],['riya_s',4,'Great notes and regular practice tests.']]
    },
    {
        username: 'rahul_verma', title: 'Rahul Verma', subjects: ['Computer Science','Python','Java'], price: 3000,
        address: '45 Tech Park Lane', city: 'Bengaluru',
        description: 'Software engineer turned tutor. Learn programming through small projects, from your first loop to data structures.',
        reviews: [['arjun_k',5,'I built my first game in Python within a month.']]
    },
    {
        username: 'priya_nair', title: 'Priya Nair', subjects: ['Biology','Chemistry'], price: 2800,
        address: '7 Marine Avenue', city: 'Kochi',
        description: 'Focused NEET and board preparation with diagrams, quick revision sheets and weekly doubt-clearing sessions.',
        reviews: [['meera_p',5,'Organic chemistry finally makes sense.'],['demo_student',4,'Very clear diagrams and explanations.']]
    },
    {
        username: 'vikram_rao', title: 'Vikram Rao', subjects: ['Economics','Accountancy','Business Studies'], price: 2200,
        address: '88 Market Street', city: 'Hyderabad',
        description: 'Commerce tutor for classes 11-12 and B.Com. students. Real-world examples and plenty of solved problems.',
        reviews: [['riya_s',4,'Accountancy is much less scary now.']]
    },
    {
        username: 'sara_khan', title: 'Sara Khan', subjects: ['English','History'], price: 1800,
        address: '23 Garden Colony', city: 'Delhi',
        description: 'Improve your essay writing, grammar and spoken English in friendly one-to-one lessons.',
        reviews: [['arjun_k',4,'Helpful feedback on every essay.'],['meera_p',5,'Lessons are fun and well planned.']]
    },
    {
        username: 'kabir_das', title: 'Kabir Das Gupta', subjects: ['Guitar','Music Theory'], price: 1500,
        address: '5 Hill Road', city: 'Mumbai',
        description: 'Beginner-friendly guitar lessons for all ages. Play your first full song in four weeks.',
        reviews: []
    }
]
