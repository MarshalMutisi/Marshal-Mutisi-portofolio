import React from 'react'
import { profile } from '../data'
import { SocialLinks } from './ui'

const Footer = () => (
    <footer className='border-t border-line'>
        <div className='mx-auto flex max-w-6xl flex-col gap-8 px-4 pt-10 pb-28 sm:px-6 md:flex-row md:items-center md:justify-between'>
            <div>
                <div className='flex items-center gap-2.5'>
                    <span className='grid size-8 place-items-center rounded-lg bg-accent font-mono text-sm font-semibold text-white'>
                        MM
                    </span>
                    <span className='font-medium text-fg'>{profile.name}</span>
                </div>
                <p className='mt-3 text-sm text-subtle'>
                    © {new Date().getFullYear()} {profile.name}. All rights reserved.
                </p>
            </div>

            <SocialLinks />
        </div>
    </footer>
)

export default Footer
