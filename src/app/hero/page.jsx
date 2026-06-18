import { Button } from '@heroui/react';
import React from 'react';

const HeroPage = () => {
    return (
      <div className="flex min-h-screen justify-between gap-4 p-24">
        <h1>Hero Page</h1>
        <Button>Hero Button</Button>
      </div>
    );
};

export default HeroPage;