import { NavLink } from 'react-router';

import { cn } from '@client/lib/utils';

import { Button } from '../ui/button';
import { Loader } from '../ui/loader';

export default function NavLinkItem(props: {
	to: string;
	name: string;
	onClick?: () => void;
}) {
	return (
		<NavLink to={props.to} end className="w-full lg:w-auto">
			{({ isActive, isPending }) => (
				<Button
					variant={'ghost'}
					onClick={props.onClick}
					className={cn(
						'w-full justify-start lg:w-auto lg:justify-center',
						isActive &&
							'lg:border-b-2 lg:border-primary lg:rounded-b-none'
					)}
				>
					{isPending && <Loader />}
					<span
						className={cn(
							isActive && 'border-b-2 border-primary lg:border-0'
						)}
					>
						{props.name}
					</span>
				</Button>
			)}
		</NavLink>
	);
}
