import {MdStar, MdLocationOn} from 'react-icons/md'

// import {FiExternalLink} from 'react-icons/fi'

import {BsBriefcaseFill} from 'react-icons/bs'

import './index.css'

const SimilarJobCard = props => {
  const {similar} = props
  const {
    id,
    companyLogoUrl,
    employmentType,
    jobDescription,
    location,
    rating,
    title,
  } = similar
  return (
    <li className="similar-card" key={id}>
      <div className="jobs-company-logo-container">
        <img src={companyLogoUrl} alt={title} className="similar-logo" />
        <div>
          <h2 className="similar-title">{title}</h2>
          <div className="jobs-rating-container">
            <MdStar size={30} color=" #fbbf24" />
            <p className="jobs-company-rating">{rating}</p>
          </div>
        </div>
      </div>
      <h2 className="job-description-title-similar">Description</h2>
      <p className="job-description-similar">{jobDescription}</p>
      <div className="jobs-location-container-similar">
        <div className="job-flex">
          <MdLocationOn size={30} color="#ffffff" className="icon-similar" />
          <p className="job-location-title">{location}</p>
        </div>
        <div className="job-flex">
          <BsBriefcaseFill size={30} color="#ffffff" className="icon-similar" />
          <p className="job-location-title">{employmentType}</p>
        </div>
      </div>
    </li>
  )
}

export default SimilarJobCard
