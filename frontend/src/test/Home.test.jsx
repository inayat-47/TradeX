import React from 'react'
import { describe , test, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import "@testing-library/jest-dom/vitest"
import Hero from '../landing/home/Hero.jsx'

describe('Hero Component', () => {
    test('render hero image', () => {
        render(<Hero />);
        const heroImage = screen.getByAltText("heroImage");
        expect(heroImage).toBeInTheDocument();
        expect(heroImage).toHaveAttribute("src", "images/homeHero.png")
    })
})
