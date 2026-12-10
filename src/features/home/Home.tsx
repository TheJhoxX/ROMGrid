import { TunnelGrid } from '@/features/home/components/TunnelGrid'
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'
import { Coffee, Copyright, GitCommitHorizontal } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { getSupportUrl } from './support-url'

export default function Home() {
    const t = useTranslations('home')
    const supportUrl = getSupportUrl(process.env.BUY_ME_A_COFFEE_URL)

    const renderCartridge = () => (
        <div className='animate-float relative inline-block'>
            <img
                src='/images/logo.svg'
                alt='ROMGrid logo'
                className='h-auto w-sm md:w-md lg:w-lg'
            />
            <Badge
                variant='secondary'
                className='absolute -top-2 -right-2 rotate-12 text-sm font-bold uppercase shadow-md'
            >
                {t('betaBadge')}
            </Badge>
        </div>
    )

    const renderCartridgeShadow = () => (
        <div className='animate-float-shadow -mt-2 h-4 w-3/4 rounded-full bg-black/20 blur-md' />
    )

    return (
        <main className='mt-12'>
            <div className='relative flex w-full flex-col items-center justify-center'>
                <TunnelGrid className='absolute inset-0 h-full w-full' />
                <div className='relative z-10 flex flex-col justify-center'>
                    <div className='flex flex-col items-center justify-center gap-12'>
                        {renderCartridge()}
                        {renderCartridgeShadow()}
                    </div>
                </div>
            </div>
            <header className='px-6 pt-6'>
                <h1 className='text-2xl font-bold'>{t('title')}</h1>
                <p className='text-muted-foreground text-sm'>
                    {t('description')}
                </p>
            </header>
            <div className='mb-4 grid grid-cols-1 gap-6 px-6 py-4 md:grid-cols-2 lg:grid-cols-2'>
                {/* What is ROMGrid? */}
                <Card className='transition-all duration-300 ease-in-out hover:-translate-y-1.5'>
                    <CardHeader>
                        <CardTitle>{t('whatIs.title')}</CardTitle>
                    </CardHeader>
                    <CardContent className='flex flex-col gap-2'>
                        <CardDescription>{t('whatIs.intro')}</CardDescription>
                        <CardDescription>
                            {t('whatIs.framesIntro')}{' '}
                            <strong className='text-foreground font-semibold'>
                                {t('whatIs.framesTerm')}
                            </strong>
                            {t('whatIs.framesBody')}
                        </CardDescription>
                    </CardContent>
                </Card>

                {/* Asset generation */}
                <Card className='transition-all duration-300 ease-in-out hover:-translate-y-1.5'>
                    <CardHeader>
                        <CardTitle>{t('iconGen.title')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <CardDescription>
                            <p>{t('iconGen.intro')}</p>
                            <ul className='my-2 list-inside list-disc space-y-1'>
                                <li>{t('iconGen.items.steamgrid')}</li>
                                <li>{t('iconGen.items.borders')}</li>
                                <li>{t('iconGen.items.batch')}</li>
                            </ul>
                        </CardDescription>
                    </CardContent>
                </Card>

                {/* Community themes */}
                <Card className='transition-all duration-300 ease-in-out hover:-translate-y-1.5'>
                    <CardHeader>
                        <CardTitle>{t('community.title')}</CardTitle>
                        <CardAction>
                            <Badge variant='secondary'>
                                {t('community.comingSoon')} 👀
                            </Badge>
                        </CardAction>
                    </CardHeader>
                    <CardContent>
                        <CardDescription>
                            <p>{t('community.intro')}</p>
                            <ul className='my-2 list-inside list-disc space-y-1'>
                                <li>{t('community.items.upload')}</li>
                                <li>{t('community.items.browse')}</li>
                                <li>{t('community.items.rate')}</li>
                            </ul>
                        </CardDescription>
                    </CardContent>
                </Card>

                {/* Support */}
                <Card className='transition-all duration-300 ease-in-out hover:-translate-y-1.5'>
                    <CardHeader>
                        <CardTitle>{t('support.title')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <CardDescription>
                            <p>{t('support.intro')}</p>
                            <ul className='my-2 list-inside list-disc space-y-1'>
                                <li>{t('support.items.bugs')}</li>
                                <li>{t('support.items.code')}</li>
                                {supportUrl && (
                                    <li>{t('support.items.donate')}</li>
                                )}
                            </ul>
                            <p>{t('support.github')}</p>
                        </CardDescription>
                    </CardContent>
                    <CardFooter className='flex flex-wrap gap-2'>
                        <Button asChild>
                            <Link
                                href='https://github.com/TheJhoxX/ROMGrid.git'
                                target='_blank'
                            >
                                <GitCommitHorizontal data-icon='inline-start' />
                                {t('support.visitRepository')}
                            </Link>
                        </Button>
                        {supportUrl && (
                            <Button
                                asChild
                                className='bg-[#FFDD00] text-[#171717] hover:bg-[#F2CD00]'
                            >
                                <a
                                    href={supportUrl}
                                    target='_blank'
                                    rel='noopener noreferrer'
                                >
                                    <Coffee data-icon='inline-start' />
                                    {t('support.buyMeACoffee')}
                                </a>
                            </Button>
                        )}
                    </CardFooter>
                </Card>

                <Card className='transition-all duration-300 ease-in-out hover:-translate-y-1.5 md:col-span-2'>
                    <CardHeader>
                        <CardTitle>{t('follow.title')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <CardDescription>
                            <p>{t('follow.p1')}</p>
                            <p className='mt-2'>{t('follow.p2')}</p>
                            <p className='mt-2 font-semibold'>
                                {t('follow.p3')}
                            </p>
                        </CardDescription>
                    </CardContent>
                </Card>
            </div>
            <div className='text-muted-foreground flex items-center justify-end gap-2 p-4 text-xs'>
                <Copyright className='h-4 w-4' />
                <p>{t('copyright')}</p>
            </div>
        </main>
    )
}
