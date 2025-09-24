
const projects = [
  {imgUrl: '/images/project-image1.jpg', title: "How to make flyer Design", description: "Lorem ipsum dolor sit amet, consec adipiscing elit awd and lorem ipsum...", skillSet: ['Typescript', 'ReactJs', 'NextJs', 'CSS', 'HTML', 'MongoDB']},
  {imgUrl: '/images/project-image2.jpg', title: "How to make flyer Design", description: "Lorem ipsum dolor sit amet, consec adipiscing elit awd and lorem ipsum...", skillSet: ['Typescript', 'ReactJs', 'NextJs', 'CSS']},
  {imgUrl: '/images/project-image3.jpg', title: "How to make flyer Design", description: "Lorem ipsum dolor sit amet, consec adipiscing elit awd and lorem ipsum...", skillSet: ['Typescript', 'ReactJs', 'NextJs', 'CSS', 'HTML', 'MongoDB']},
  {imgUrl: '/images/project-image4.jpg', title: "How to make flyer Design", description: "Lorem ipsum dolor sit amet, consec adipiscing elit awd and lorem ipsum...", skillSet: ['Typescript', 'ReactJs', 'NextJs', 'CSS', 'HTML', 'MongoDB']},
  {imgUrl: '/images/project-image5.jpg', title: "How to make flyer Design", description: "Lorem ipsum dolor sit amet, consec adipiscing elit awd and lorem ipsum...", skillSet: ['Typescript', 'ReactJs', 'NextJs', 'CSS', 'HTML', 'MongoDB']},
  {imgUrl: '/images/project-image6.jpg', title: "How to make flyer Design", description: "Lorem ipsum dolor sit amet, consec adipiscing elit awd and lorem ipsum...", skillSet: ['Typescript', 'ReactJs', 'NextJs', 'CSS', 'HTML', 'MongoDB']},
];

const reviews = [
  {id: 1, ratings: 5, title: "Great Quality", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vitae nulla diam in ac dictum a urna viverra morbi. Morbi donec amet....", imgUrl: '/images/user1.jpg', name: 'James Gouse', role: 'Graphic Designer'},
  {id: 2, ratings: 5, title: "Amazing work!", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vitae nulla diam in ac dictum a urna viverra morbi. Morbi donec amet....", imgUrl: '/images/user2.jpg', name: 'Tiana Philips', role: 'Graphic Designer'},
  {id: 1, ratings: 5, title: "Great Quality", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vitae nulla diam in ac dictum a urna viverra morbi. Morbi donec amet....", imgUrl: '/images/user1.jpg', name: 'James Gouse', role: 'Graphic Designer'},
  {id: 3, ratings: 5, title: "Great Quality", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vitae nulla diam in ac dictum a urna viverra morbi. Morbi donec amet....", imgUrl: '/images/user3.jpg', name: 'Talan Westervelt', role: 'Business man'},
  {id: 2, ratings: 5, title: "Amazing work!", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vitae nulla diam in ac dictum a urna viverra morbi. Morbi donec amet....", imgUrl: '/images/user2.jpg', name: 'Tiana Philips', role: 'Graphic Designer'},
  {id: 1, ratings: 5, title: "Great Quality", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vitae nulla diam in ac dictum a urna viverra morbi. Morbi donec amet....", imgUrl: '/images/user1.jpg', name: 'James Gouse', role: 'Graphic Designer'},
  {id: 2, ratings: 5, title: "Amazing work!", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vitae nulla diam in ac dictum a urna viverra morbi. Morbi donec amet....", imgUrl: '/images/user2.jpg', name: 'Tiana Philips', role: 'Graphic Designer'},
  {id: 1, ratings: 5, title: "Great Quality", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vitae nulla diam in ac dictum a urna viverra morbi. Morbi donec amet....", imgUrl: '/images/user1.jpg', name: 'James Gouse', role: 'Graphic Designer'},
  {id: 3, ratings: 5, title: "Great Quality", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vitae nulla diam in ac dictum a urna viverra morbi. Morbi donec amet....", imgUrl: '/images/user3.jpg', name: 'Talan Westervelt', role: 'Business man'},
  {id: 2, ratings: 5, title: "Amazing work!", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vitae nulla diam in ac dictum a urna viverra morbi. Morbi donec amet....", imgUrl: '/images/user2.jpg', name: 'Tiana Philips', role: 'Graphic Designer'},
]

const renderProjects = () => {
  const items = document.querySelector('.project-cards');

  for(const p of projects) {
    const project = document.createElement('div');
    project.classList.add('project-card');
    project.innerHTML = `<img src="${p.imgUrl}" alt="">
            <div class="project-content">
              <div class="content-data">
                <h3>${p.title}</h3>
                <p>${p.description}</p>
              </div>
              <div class="content-badges">
              ${(p.skillSet.map(s => `<span class="badge">${s}</span>`)).join('')}
              </div>
            </div>`
    
    items.append(project);
  }
}

const renderReviews = () => {
  const reviewWrapper = document.querySelector('.recommendation-cards');

  for(let r of reviews) {
    const review = document.createElement('div');
    review.classList.add('recommendation-card', 'swiper-slide');
    review.innerHTML = `
    <div class="rattings">
    <span><img src="/images/Shape.svg" alt=""></span>
    <span><img src="/images/Shape.svg" alt=""></span>
    <span><img src="/images/Shape.svg" alt=""></span>
    <span><img src="/images/Shape.svg" alt=""></span>
    <span><img src="/images/Shape.svg" alt=""></span>
    </div>
    <h4 class="title">${r.title}</h4>
    <p class="rat-desc">${r.description}</p>
    <div class="profile">
    <img src="${r.imgUrl}" alt="User 1">
    <div class="user-info">
    <h4>${r.name}</h4>
    <p>${r.role}</p>
    </div>
    </div>`

    reviewWrapper.append(review);
  }
}

renderProjects();
renderReviews();