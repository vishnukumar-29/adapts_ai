import React from 'react'
import Paragraph from '../common/Paragraph'
import { TERMS_OF_USE_LIST } from '@/utils/helper';

const TermsContent = () => {
  return (
    <div className='lg:py-20 pb-[100px] relative'>
        <div className="!w-[199px] max-sm:!w-20 blur-[160px] h-[199px] bg-button-linear-revert absolute top-[18%] z-10 !left-[-10%] pointer-events-none"></div>
      <div className="!w-[199px] max-sm:!w-20 blur-[160px] h-[199px] bg-button-linear-revert absolute bottom-[38%] z-10 !left-[-10%] pointer-events-none"></div>
       <div className="!w-[199px] max-sm:!w-20 blur-[160px] h-[199px] bg-button-linear-revert absolute bottom-[10%] z-10 !left-[-10%] pointer-events-none"></div>
            <div className="w-[69px] blur-[100px] max-sm:!w-20 h-[199px] bg-button-linear-revert absolute top-[32%] z-10 right-0 pointer-events-none"></div>
      <div className="container max-w-[760px] w-full px-3 xl:px-0">
          <p className='font-Poppins font-normal text-lg !leading-normal text-white sm:text-xl'>Last updated: <span className='text-light-white'>June 06, 2024</span> </p>
          <p className='!leading-140 font-semibold sm:text-xl text-lg font-Montserrat text-white my-4'>Website Terms of Use V1</p>
          <Paragraph className="!font-Montserrat !text-light-white pb-5 mb:pb-8 lg:pb-11">The website located at www.adapts.ai (the “Site”) is a copyrighted work belonging to VerifyAI Inc (“Company”, “us”, “our”, and “we”).  Certain features of the Site may be subject to additional guidelines, terms, or rules, which will be posted on the Site in connection with such features.  All such additional terms, guidelines, and rules are incorporated by reference into these Terms. </Paragraph>
          <Paragraph className="!font-poppins !text-light-white text-justify pb-5 mb:pb-8 lg:pb-11">THESE TERMS OF USE (THESE “TERMS”) SET FORTH THE LEGALLY BINDING TERMS AND CONDITIONS THAT GOVERN YOUR USE OF THE SITE.  BY ACCESSING OR USING THE SITE, YOU ARE ACCEPTING THESE TERMS (ON BEHALF OF YOURSELF OR THE ENTITY THAT YOU REPRESENT), AND YOU REPRESENT AND WARRANT THAT YOU HAVE THE RIGHT, AUTHORITY, AND CAPACITY TO ENTER INTO THESE TERMS (ON BEHALF OF YOURSELF OR THE ENTITY THAT YOU REPRESENT).  YOU MAY NOT ACCESS OR USE THE SITE OR ACCEPT THE TERMS IF YOU ARE NOT AT LEAST 18 YEARS OLD. IF YOU DO &nbsp; NOT &nbsp; AGREE &nbsp; WITH &nbsp; ALL &nbsp; OF &nbsp; THE &nbsp; PROVISIONS &nbsp; OF &nbsp; THESE &nbsp; TERMS, &nbsp; DO &nbsp; NOT &nbsp; ACCESS &nbsp; AND/OR &nbsp; USE  &nbsp;THE &nbsp;SITE.   </Paragraph>  
          <Paragraph className="font-Poppins !text-light-white text-justify !leading-normal">PLEASE  BE  AWARE THAT SECTION 10.2  CONTAINS PROVISIONS  GOVERNING HOW TO RESOLVE DISPUTES BETWEEN YOU AND COMPANY. AMONG OTHER THINGS, SECTION 10.2 INCLUDES AN AGREEMENT TO ARBITRATE WHICH REQUIRES, WITH LIMITED EXCEPTIONS, THAT ALL DISPUTES BETWEEN YOU AND US SHALL BE RESOLVED BY BINDING AND FINAL ARBITRATION.  SECTION 10.2 ALSO CONTAINS A CLASS ACTION AND JURY TRIAL WAIVER.  PLEASE READ SECTION 10.2 CAREFULLY.</Paragraph>
          <Paragraph className="font-Poppins !text-light-white text-justify !leading-normal">UNLESS YOU OPT OUT OF THE AGREEMENT TO ARBITRATE WITHIN 30 DAYS: </Paragraph>
          <Paragraph className="font-Poppins !text-light-white text-justify !leading-normal">(1) YOU WILL ONLY BE PERMITTED TO PURSUE DISPUTES OR CLAIMS AND SEEK RELIEF AGAINST US ON AN INDIVIDUAL BASIS, NOT AS A PLAINTIFF OR CLASS MEMBER IN ANY CLASS OR REPRESENTATIVE ACTION OR PROCEEDING AND YOU WAIVE YOUR RIGHT TO PARTICIPATE IN A CLASS ACTION LAWSUIT OR CLASS-WIDE ARBITRATION; AND (2) YOU ARE WAIVING YOUR RIGHT TO PURSUE DISPUTES OR CLAIMS AND SEEK RELIEF IN A COURT OF LAW AND TO HAVE A JURY TRIAL. </Paragraph>
          <div className='md:my-8 my-10'>
            <p className='sm:text-2xl  text-xl font-bold font-Montserrat !leading-140 text-white pb-4 md:pb-8'>Accounts </p>
            <div className=''>
              <p className='!leading-140 font-semibold pb-4 sm:text-xl text-lg font-Montserrat text-white '>Account Creation</p>
              <Paragraph className="font-Poppins">In order to use certain features of the Site, you must register for an account (“Account”) and provide certain information about yourself as prompted by the account registration form.  You represent and warrant that: (a) all required registration information you submit is truthful and accurate; (b) you will maintain the accuracy of such information. You may delete your Account at any time, for any reason, by following the instructions on the Site.  Company may suspend or terminate your Account in accordance with Section 8.  </Paragraph>
            </div>
             <div className='md:pt-6 pt-4'>
              <p className='!leading-140 font-semibold pb-4 sm:text-xl text-lg font-Montserrat text-white '>Account Responsibilities</p>
              <Paragraph className="font-Poppins">You are responsible for maintaining the confidentiality of your Account login information and are fully responsible for all activities that occur under your Account.  You agree to immediately notify Company of any unauthorized use, or suspected unauthorized use of your Account or any other breach of security.  Company cannot and will not be liable for any loss or damage arising from your failure to comply with the above requirements. </Paragraph>
            </div>
          </div>
          <div>
            <p className='sm:text-2xl text-xl font-bold font-Montserrat !leading-140 text-white pb-8'>Access to the Site   </p>
            {TERMS_OF_USE_LIST.map((data, index) => (
                <div key={index} className=''>
                <p className='!leading-140 font-semibold md:pb-4 pb-2 md:pt-6 pt-4 sm:text-xl text-lg font-Montserrat text-white '>{data.title }</p>
                <Paragraph className="font-Poppins !text-light-white">{ data.description} </Paragraph>
            </div>
            ))}
        
          </div>
     
        </div> 
    </div>
  )
}

export default TermsContent
