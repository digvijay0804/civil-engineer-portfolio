import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Certificate {
  id: number;
  title: string;
  organization: string;
  date: string;
  description: string;
  image: string;
  category: string;
  details: string;
}

@Component({
  selector: 'app-certificates',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './certificates.html',
  styleUrl: './certificates.css'
})
export class Certificates {

  certificates: Certificate[] = [
    {
      id: 1,
      title: 'Digital Productivity with AI',
      organization: 'CSC Academy – Passport to Earning',
      date: '20 June 2025',
      description:
        'Successfully completed the Digital Productivity with AI course offered by Passport to Earning: CSC Academy.',
      image: '/digital-productivity.png',
      category: 'COURSE COMPLETION',
      details: 'Score: 85%'
    },
    {
      id: 2,
      title: '5D BIM Carnival Workshop',
      organization: 'Design Studio, Sangli',
      date: '26 February 2025',
      description:
        'Successfully participated in the specialized 5D BIM Carnival Workshop conducted by Design Studio Institute.',
      image: '/bim-workshop.png',
      category: 'WORKSHOP',
      details: 'CAD & IT Training Institute'
    },
    {
      id: 3,
      title: 'Industrial Training',
      organization: 'Maharashtra State Board of Technical Education',
      date: '02 June – 23 August 2025',
      description:
        'Successfully completed industrial training at M/S Shree Dhanmala Construction as part of the Diploma in Civil Engineering.',
      image: '/industrial-training.png',
      category: 'INDUSTRIAL TRAINING',
      details: 'Shree Dhanmala Construction'
    },
      {
      id: 4,
      title: 'SkillUP 101 - MS Excel',
      organization: 'EDUCBA',
      category: 'COURSE',
      date: 'December 14, 2026',
      details: 'Certificate of Completion (ID: JBX-GPHY8)',
      description: 'Successfully completed the SkillUP 101 - MS Excel course by EDUCBA.',
      image: '/certificate-4.png'
    }
  ];

}