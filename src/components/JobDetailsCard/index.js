import {Link} from 'react-router-dom'

import {MdStar, MdLocationOn} from 'react-icons/md'

import {BsBriefcaseFill} from 'react-icons/bs'

import './index.css'

const JobDetailsCard = props => {
  const {job} = props
  const {
    companyLogoUrl,
    id,
    employmentType,
    jobDescription,
    location,
    packagePerAnnum,
    rating,
    title,
  } = job

  return (
    <Link to={`jobs/${id}`} className="link">
      <li className="job-card">
        <div className="company-logo-container">
          <img src={companyLogoUrl} className="company-logo" alt={title} />
          <div>
            <h2 className="company-title">{title}</h2>
            <div className="rating-container">
              <MdStar className="star-icon" size={24} />
              <p className="company-rating">{rating}</p>
            </div>
          </div>
        </div>
        <div className="flex-container">
          <div className="package-container">
            <div className="left-section">
              <div className="info-item">
                <MdLocationOn
                  size={24}
                  color="#ffffff"
                  className="location-icon"
                />
                <p className="company-rating">{location}</p>
              </div>

              <div className="info-item">
                <BsBriefcaseFill
                  size={24}
                  color="#ffffff"
                  className="case-fill-icon"
                />
                <p className="company-rating">{employmentType}</p>
              </div>
            </div>

            <p className="salary">{packagePerAnnum}</p>
          </div>
        </div>
        <hr className="line" />
        <div className="description-container">
          <h4 className="company-description">Description</h4>
          <p className="job-description">{jobDescription}</p>
        </div>
      </li>
    </Link>
  )
}

export default JobDetailsCard
