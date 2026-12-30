import {block} from '../../../utils/cn';
import {TreeView} from '../../TreeView/TreeView';
import i18n from '../i18n';

import './ErrorView.scss';

interface ErrorViewProps {
    level?: number;
}

const b = block('ydb-navigation-tree-view-error');

export function ErrorView({level}: ErrorViewProps) {
    const {t} = i18n.useTranslation();

    return <TreeView name={<span className={b()}>{t('label_error')}</span>} level={level} />;
}
