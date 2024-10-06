import { registerBlockType } from '@wordpress/blocks';
import { select, dispatch } from '@wordpress/data';
import './style.scss';

/**
 * Internal dependencies
 */
import Edit from './edit';
import save from './save';
import metadata from './block.json';
const { popupBuilder } = window.gutenkit.editorIcon;
const postType = 'gutenkit-popup'; // Define the custom post type
const blockName = 'gutenkit-pro/popup-builder'; // Define the custom block name

registerBlockType( metadata.name, {
	...metadata,
	/**
	 * @see ./edit.js
	 */
	edit: Edit,

	/**
	 * Block icon
	 */
	icon: {
		src: popupBuilder,
	},

	/**
	 * @see ./save.js
	 */
	save,
} );

// Restrict block insertion in the editor
wp.hooks.addFilter(
	'blocks.registerBlockType',
	'gutenkit-pro/limit-blocks-to-custom-block',
	( settings, name ) => {
		if ( name !== blockName ) {
			settings.parent = [ blockName ];
		}
		return settings;
	}
);

// Remove inserter if there is any block outside of our custom block
wp.hooks.addFilter( 'editor.BlockListBlock', blockName, ( BlockListBlock ) => {
	return ( props ) => {
		const { clientId } = props;
		const rootBlocks = select( 'core/block-editor' ).getBlocks();
		const blockParents =
			select( 'core/block-editor' ).getBlockParents( clientId );

		if ( rootBlocks.length > 1 && blockParents.length === 0 ) {
			// If there is more than one root block, remove the block
			dispatch( 'core/block-editor' ).removeBlock(
				rootBlocks.slice( -1 )[ 0 ].clientId
			);
			return null;
		}

		return <BlockListBlock { ...props } />;
	};
} );
