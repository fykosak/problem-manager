import { ArrowDown } from 'lucide-react';
import { generatePath } from 'react-router';

import { acl } from '@server/acl/aclFactory';

import useCurrentRoute from '@client/hooks/useCurrentRoute';
import { usePersonRoles } from '@client/hooks/usePersonRoles';

import { Button } from '../ui/button';
import { ContestIcon } from '../ui/contestIcon';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import DropdownLinkItem from './dropdownLinkItem';
import NavigationBar, {
	navigationDropdownContentClassName,
} from './navigationBar';

const links = [
	{ name: 'Úlohy', link: '' },
	{ name: 'Návrhy na úlohy', link: 'tasks/suggestions' },
];

export default function ContestNavigationBar({
	contests,
	selectedContest,
	selectedYear,
}: {
	contests: {
		contestId: number;
		name: string;
		symbol: string;
		years: {
			contestYearId: number;
			contestId: number;
			year: number;
		}[];
	}[];
	selectedContest: {
		contestId: number;
		name: string;
		symbol: string;
		years: {
			contestYearId: number;
			contestId: number;
			year: number;
		}[];
	};
	selectedYear: {
		contestYearId: number;
		contestId: number;
		year: number;
	};
}) {
	const personRoles = usePersonRoles();
	const currentRoute = useCurrentRoute();
	if (!currentRoute) {
		throw new Error('No route matched');
	}

	const contestItems = contests
		.filter((contest) => {
			return acl.isAllowedContest(personRoles, contest.symbol, 'contest');
		})
		.map((contest) => {
			const contestYear = contest.years.at(0)?.year;
			const path = generatePath('/' + currentRoute.route.path, {
				...currentRoute.params,
				contest: contest.symbol,
				year: contestYear,
			});
			return (
				<DropdownLinkItem key={contest.contestId} to={path}>
					<ContestIcon contestSymbol={contest.symbol} />{' '}
					{contest.name}
				</DropdownLinkItem>
			);
		});
	const yearItems = selectedContest.years.map((year) => {
		const path = generatePath('/' + currentRoute.route.path, {
			...currentRoute.params,
			year: year.year,
		});
		return (
			<DropdownLinkItem key={year.year} to={path}>
				{year.year + '. ročník'}
			</DropdownLinkItem>
		);
	});

	return (
		<NavigationBar links={links}>
			<DropdownMenu>
				<DropdownMenuTrigger asChild>
					<Button
						variant="ghost"
						className="w-full justify-start lg:w-auto lg:justify-center"
					>
						{selectedYear.year}. ročník <ArrowDown />
					</Button>
				</DropdownMenuTrigger>
				<DropdownMenuContent
					align="start"
					className={navigationDropdownContentClassName}
				>
					{yearItems}
				</DropdownMenuContent>
			</DropdownMenu>

			<DropdownMenu>
				<DropdownMenuTrigger asChild>
					<Button
						variant="ghost"
						className="w-full justify-start lg:w-auto lg:justify-center"
					>
						<ContestIcon contestSymbol={selectedContest.symbol} />
						{selectedContest.name} <ArrowDown />
					</Button>
				</DropdownMenuTrigger>
				<DropdownMenuContent
					align="start"
					className={navigationDropdownContentClassName}
				>
					{contestItems}
				</DropdownMenuContent>
			</DropdownMenu>
		</NavigationBar>
	);
}
