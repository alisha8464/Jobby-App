import {Component} from 'react'
import Cookies from 'js-cookie'

import {MdStar, MdLocationOn} from 'react-icons/md'

import {FiExternalLink} from 'react-icons/fi'

import {BsBriefcaseFill} from 'react-icons/bs'

import Loader from 'react-loader-spinner'

import './index.css'
import Header from '../Header'
import SimilarJobCard from '../SimilarJobCard'
// import {async} from 'fast-glob'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  inProgress: 'IN_PROGRESS',
  isLoading: true,
}

class JobItemDetailsCard extends Component {
  state = {
    jobCard: {},
    similarJobs: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getSpecificJobDetails()
  }

  getSpecificJobDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {match} = this.props
    const {params} = match
    const {id} = params

    const jwtToken = Cookies.get('jwt_token')

    // const {jobCard, similarJobs} = this.state

    const apiUrl = `https://apis.ccbp.in/jobs/${id}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(apiUrl, options)
    const data = await response.json()

    if (response.ok === true) {
      const fetchedJob = {
        id: data.job_details.id,
        companyLogoUrl: data.job_details.company_logo_url,
        title: data.job_details.title,
        companyWebsiteUrl: data.job_details.company_website_url,
        employmentType: data.job_details.employment_type,
        jobDescription: data.job_details.job_description,
        skills: data.job_details.skills.map(eachSkill => ({
          imageUrl: eachSkill.image_url,
          name: eachSkill.name,
        })),
        lifeAtCompany: {
          description: data.job_details.life_at_company.description,
          imageUrl: data.job_details.life_at_company.image_url,
        },
        location: data.job_details.location,
        packagePerAnnum: data.job_details.package_per_annum,
        rating: data.job_details.rating,
      }
      const similarJobCardData = data.similar_jobs.map(eachSimilarJob => ({
        id: eachSimilarJob.id,
        companyLogoUrl: eachSimilarJob.company_logo_url,
        employmentType: eachSimilarJob.employment_type,
        jobDescription: eachSimilarJob.job_description,
        location: eachSimilarJob.location,
        rating: eachSimilarJob.rating,
        title: eachSimilarJob.title,
      }))
      this.setState({
        jobCard: fetchedJob,
        similarJobs: similarJobCardData,
        apiStatus: apiStatusConstants.success,
        isLoading: false,
      })
    }
  }

  renderLoaderView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderSimilarCardView = () => {
    const {jobCard, similarJobs} = this.state
    return (
      <div className="jobs-card-details">
        <div className="jobs-cards-container">
          <div className="jobs-company-logo-container">
            <img
              src={jobCard.companyLogoUrl}
              alt={jobCard.title}
              className="jobs-company-logo"
            />

            <div>
              <h2 className="jobs-company-title">{jobCard.title}</h2>
              <div className="jobs-rating-container">
                <MdStar size={30} color=" #fbbf24" />
                <p className="jobs-company-rating">{jobCard.rating}</p>
              </div>
            </div>
          </div>
          <div className="jobs-company-location-container">
            <div className="jobs-left-section">
              <div className="job-location-container">
                <MdLocationOn size={30} color="#ffffff" className="icon" />
                <p className="job-location-title">{jobCard.location}</p>
              </div>
              <div className="job-location-container">
                <BsBriefcaseFill size={30} color="#ffffff" className="icon" />
                <p className="job-location-title">{jobCard.employmentType}</p>
              </div>
            </div>
            <p className="job-package">{jobCard.packagePerAnnum}</p>
          </div>
          <hr className="line" />
          <div className="job-description-container">
            <div className="visit-container">
              <h2 className="job-description-title">Description</h2>
              <a
                className="visit-button-container"
                href={jobCard.companyWebsiteUrl}
              >
                Visit <FiExternalLink size={20} />
              </a>
            </div>
            <p className="job-description-data">{jobCard.jobDescription}</p>
          </div>
          <h2 className="job-description-title-skill">Skills</h2>
          <ul className="job-skill-list">
            {jobCard.skills?.map(skill => (
              <li key={skill.name} className="skill-item">
                <img
                  src={skill.imageUrl}
                  alt={skill.name}
                  className="skill-img"
                />
                <p className="skill-name">{skill.name}</p>
              </li>
            ))}
          </ul>
          <h2 className="job-description-title-life">Life at Company</h2>
          <div className="life-at-container">
            <p className="life-at-company-description">
              {jobCard.lifeAtCompany?.description}
            </p>
            <img
              src={jobCard.lifeAtCompany?.imageUrl}
              alt={jobCard.lifeAtCompany?.description}
            />
          </div>
        </div>
        <div className="card">
          <h1 className="similar-jobs-header">Similar Jobs</h1>
          <ul className="similar-container">
            {similarJobs.map(similarJobItem => (
              <SimilarJobCard
                similar={similarJobItem}
                key={similarJobItem.id}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }

  renderAllCardsView = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return this.renderLoaderView()
      case apiStatusConstants.success:
        return this.renderSimilarCardView()

      default:
        return null
    }
  }

  render() {
    // const {jobCard, similarJobs} = this.state

    return (
      <>
        <Header />
        {this.renderAllCardsView()}
      </>
    )
  }
}

export default JobItemDetailsCard
