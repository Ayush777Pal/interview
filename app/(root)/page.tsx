//NEXT js is based on file based routing perosonality

import React from 'react'
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { dummyInterviews } from '@/constants';
import InterviewCard from '@/components/InterviewCard';


const page = () => {
  return (
    <>
    <section className='card-cta'>
      <div className='flex flex-col gap-6 max-w-lg'>
        <h2> Get Interview-Ready with AI-Powered Practice & Feedback</h2>
        <p className='text-lg'>
          Practice on real interview questions & get instant feedback
        </p>
        <Button asChild className='btn-primary max-sm:w-full'>
          <Link href="/interview">Start You Interview Now </Link>
        </Button>
      </div>
      <Image src='/robot.png' alt='robo-dude' width={400} height={400} className='max-sm:hidden'></Image>
    </section>
    {/* section for keeping the record for many interview you have given */}
    <section className='flex flex-col gap-6 mt-8'>
      <h2> Your Interview </h2>
      <div className='interviews-section'>
        {dummyInterviews.map((interview)=>(
          <InterviewCard {...interview} key={interview.id}/>
        ))}
      </div>
    </section>
    {/* section for keeping the record for different interviews */}
    <section className='flex flex-col gap-6 mt-8'>
      <h2> Take an Interview</h2>
      <div className='interviews-section'>
        {dummyInterviews.map((interview)=>(
          <InterviewCard {...interview} key={interview.id}/>
        ))}
        {/* <p>There are no interviews available</p> */}
      </div>
    </section>
    </>
  )
}

export default page