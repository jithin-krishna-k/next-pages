import type { Meta, StoryObj } from '@storybook/react';
import { Card, CardHeader, CardContent, CardFooter } from './Card';
import { Button } from './Button';

const meta: Meta<typeof Card> = {
  title: 'UI/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <h3 className="text-bp-h3 font-semibold">Card Title</h3>
      </CardHeader>
      <CardContent>
        <p className="text-bp-body text-bp-grey-500">
          This is a basic card component with header and content areas.
        </p>
      </CardContent>
      <CardFooter>
        <Button size="sm">Action</Button>
      </CardFooter>
    </Card>
  ),
};

export const Hover: Story = {
  render: () => (
    <Card hover className="w-80">
      <CardHeader>
        <h3 className="text-bp-h3 font-semibold">Hoverable Card</h3>
      </CardHeader>
      <CardContent>
        <p className="text-bp-body text-bp-grey-500">
          This card has hover effects enabled.
        </p>
      </CardContent>
    </Card>
  ),
};

export const WithoutFooter: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <h3 className="text-bp-h3 font-semibold">Simple Card</h3>
      </CardHeader>
      <CardContent>
        <p className="text-bp-body text-bp-grey-500">
          This card only has header and content sections.
        </p>
      </CardContent>
    </Card>
  ),
};