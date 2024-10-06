import {
	useBlockProps,
	InnerBlocks,
	useInnerBlocksProps,
	store as blockEditorStore,
} from '@wordpress/block-editor';
import { useSelect } from '@wordpress/data';
import Settings from './settings';
import './editor.scss';
import { useEffect } from '@wordpress/element';

export default function Edit( props ) {
	const { attributes, setAttributes, clientId, context, advancedControl } =
		props;
	const blockName = 'gutenkit-pro/popup-builder'; // Define the custom block name
	const { GkitStyle, GkitIcon } = window.gutenkit.components;
	const { useDeviceType } = window.gutenkit.helpers;
	const device = useDeviceType();
	// Fetch all available blocks
	const allBlocks = wp.blocks.getBlockTypes();

	// Filter blocks that except popup
	const allowedBlocks = allBlocks.filter(
		( block ) => block.name !== blockName
	);

	const blockProps = useBlockProps( {
		className: 'gutenkit-popup-modal',
	} );

	const { hasChildBlocks, hasParent, isParent } = useSelect(
		( select ) => {
			const { getBlockOrder, getBlockParentsByBlockName } =
				select( blockEditorStore );
			return {
				hasChildBlocks: getBlockOrder( clientId ).length > 0,
				hasParent:
					getBlockParentsByBlockName( clientId, blockName ).length > 0
						? true
						: false,
				isParent:
					getBlockParentsByBlockName( clientId, blockName ).length ===
					0
						? true
						: false,
			};
		},
		[ clientId ]
	);

	const innerBlocksProps = useInnerBlocksProps(
		{
			className: 'gutenkit-popup',
		},
		{
			allowedBlocks,
			renderAppender: hasChildBlocks
				? undefined
				: InnerBlocks.ButtonBlockAppender,
		}
	);

	useEffect( () => {
		setAttributes( { postId: context?.postId } );
	}, [] );

	return (
		<>
			<GkitStyle blocksCSS={ attributes?.blocksCSS } />

			<Settings
				attributes={ attributes }
				setAttributes={ setAttributes }
				device={ device }
				advancedControl={ advancedControl }
			/>

			<div { ...blockProps } id={ `gutenkit-popup-${ context?.postId }` }>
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
		</>
	);
}
