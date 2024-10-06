import { useBlockProps, useInnerBlocksProps } from '@wordpress/block-editor';

export default function save( { attributes } ) {
	const { GkitIcon } = window.gutenkit.components;
	const blockProps = useBlockProps.save( {
		className: 'gutenkit-popup-modal',
	} );
	const innerBlocksProps = useInnerBlocksProps.save( {
		className: 'gutenkit-popup',
	} );

	const { openTrigger, animationDuration, entrAnimation, exitAnimation } =
		attributes;

	const settings = {
		openTrigger,
		animationDuration,
		entrAnimation,
		exitAnimation,
	};

	switch ( attributes?.openTrigger ) {
		case 'page-load':
			settings.pageLoadDelay = attributes?.pageLoadDelay;
			break;

		case 'page-exit':
			settings.scrolledToValue = attributes?.scrolledToValue;
			break;

		case 'inactivity':
			settings.userInactivityTime = attributes?.userInactivityTime;
			break;

		case 'page-scroll':
			settings.scrolledToValue = attributes?.scrolledToValue;
			break;

		case 'on-date':
			settings.onDateValue = attributes?.onDateValue;
			break;

		case 'custom-selector':
			settings.customSelector = attributes?.customSelector;
			break;
		default:
			break;
	}

	if ( attributes?.outsideClose )
		settings.outsideClose = attributes?.outsideClose;

	return (
		<div
			{ ...blockProps }
			id={ `gutenkit-popup-${ attributes?.postId }` }
			data-settings={ JSON.stringify( settings ) }
		>
			<div className="gutenkit-popup-container popup_animated">
				{ attributes?.useCloseButton && (
					<GkitIcon
						icon={ attributes?.closeButtonIcon }
						className="gutenkit-popup-close"
						tagName="a"
					/>
				) }
				<div className="gutenkit-popup-content">
					<div { ...innerBlocksProps }></div>
				</div>
			</div>
		</div>
	);
}
