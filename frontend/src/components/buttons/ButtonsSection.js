import React from 'react';
import { Box, Grid, Typography, RadioGroup, FormControlLabel, Radio } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { ButtonsFilled } from './ButtonsFilled';
import { ButtonsOutline } from './ButtonsOutline';
import { ColorTokens } from '../../theme/colors';

const states = ['default', 'hover', 'pressed', 'inactive'];
const sizes = ['small', 'medium', 'large'];

const sizeLabelOf = (t, s) => (s === 'small' ? t('buttons.size.s', 'S') : s === 'medium' ? t('buttons.size.m', 'M') : t('buttons.size.l', 'L'));
const stateLabelOf = (t, st) => {
  if (st === 'default') return t('buttons.states.default', 'Default');
  if (st === 'hover') return t('buttons.states.hover', 'Hover');
  if (st === 'pressed') return t('buttons.states.pressed', 'Pressed');
  return t('buttons.states.inactive', 'Inactive');
};

// Outline components (Text)
const OutlineTextGroup = ({ mode, title }) => {
  const { t } = useTranslation();
  const sizeLabel = (s) => sizeLabelOf(t, s);
  const stateLabel = (st) => stateLabelOf(t, st);
  const label = t('buttons.label', 'Button');
  return (
    <Box sx={{ p: 2, border: '1px dashed #DDDFE4', borderRadius: '8px', backgroundColor: mode === 'dark' ? ColorTokens.gray['900'] : '#FFFFFF' }}>
      <Typography variant="body2" sx={{ mb: 1, color: mode === 'dark' ? '#E5E7EB' : '#323539' }}>{title}</Typography>
      <Grid container spacing={1}>
        <Grid item xs={12}>
          <Grid container spacing={1} sx={{ pl: 10 }}>
            {sizes.map((s) => (
              <Grid key={s} item xs="auto">
                <Typography variant="caption" color="text.secondary">{sizeLabel(s)}</Typography>
              </Grid>
            ))}
          </Grid>
        </Grid>
        {states.map((state) => (
          <Grid key={state} item xs={12}>
            <Grid container spacing={1} alignItems="center">
              <Grid item xs="auto" sx={{ width: 90 }}>
                <Typography variant="caption" color="text.secondary">{stateLabel(state)}</Typography>
              </Grid>
              {sizes.map((size) => (
                <Grid key={size} item xs="auto">
                  <ButtonsOutline
                    label={label}
                    size={size}
                    themeMode={mode}
                    state={state}
                    outlineType="text"
                  />
                </Grid>
              ))}
            </Grid>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

const OutlineTextExampleGroup = ({ mode, title }) => {
  const { t } = useTranslation();
  const [size, setSize] = React.useState('small');
  const [state, setState] = React.useState('default');
  const label = t('buttons.label', 'Button');
  const sizeLabel = (s) => sizeLabelOf(t, s);
  const stateLabel = (st) => stateLabelOf(t, st);
  const labelColor = mode === 'dark' ? '#E5E7EB' : 'inherit';
  return (
    <Box sx={{ p: 2, border: '1px dashed #DDDFE4', borderRadius: '8px', backgroundColor: mode === 'dark' ? ColorTokens.gray['900'] : '#FFFFFF' }}>
      <Typography variant="body2" sx={{ mb: 1, color: mode === 'dark' ? '#E5E7EB' : '#323539' }}>{title}</Typography>
      <Grid container spacing={2} alignItems="center" sx={{ mb: 1 }}>
        <Grid item xs={12} md="auto">
          <RadioGroup row value={size} onChange={(e) => setSize(e.target.value)}>
            {sizes.map((s) => (
              <FormControlLabel key={s} value={s} control={<Radio size="small" />} label={sizeLabel(s)} sx={{ color: labelColor, mr: 1 }} />
            ))}
          </RadioGroup>
        </Grid>
        <Grid item xs={12} md="auto">
          <RadioGroup row value={state} onChange={(e) => setState(e.target.value)}>
            {states.map((st) => (
              <FormControlLabel key={st} value={st} control={<Radio size="small" />} label={stateLabel(st)} sx={{ color: labelColor, mr: 1 }} />
            ))}
          </RadioGroup>
        </Grid>
      </Grid>
      <ButtonsOutline label={label} size={size} themeMode={mode} state={state} outlineType="text" />
    </Box>
  );
};

const OutlineTextUsageGroup = ({ mode, title }) => {
  const { t } = useTranslation();
  const label = t('buttons.label', 'Button');
  const textColor = mode === 'dark' ? '#E5E7EB' : '#323539';
  return (
    <Box sx={{ p: 2, border: '1px dashed #DDDFE4', borderRadius: '8px', backgroundColor: mode === 'dark' ? ColorTokens.gray['900'] : '#FFFFFF' }}>
      <Typography variant="body2" sx={{ mb: 1, color: textColor }}>{title}</Typography>
      <Grid container spacing={2} alignItems="center">
        <Grid item>
          <Typography variant="caption" sx={{ color: textColor }}>{t('buttons.usage.textOnly', 'Text only')}</Typography>
          <Box sx={{ mt: 0.5 }}>
            <ButtonsOutline themeMode={mode} label={label} showLeftIcon={false} showRightIcon={false} outlineType="text" />
          </Box>
        </Grid>
        <Grid item>
          <Typography variant="caption" sx={{ color: textColor }}>{t('buttons.usage.leftIcon', 'Left icon')}</Typography>
          <Box sx={{ mt: 0.5 }}>
            <ButtonsOutline themeMode={mode} label={label} showRightIcon={false} outlineType="text" />
          </Box>
        </Grid>
        <Grid item>
          <Typography variant="caption" sx={{ color: textColor }}>{t('buttons.usage.rightIcon', 'Right icon')}</Typography>
          <Box sx={{ mt: 0.5 }}>
            <ButtonsOutline themeMode={mode} label={label} showLeftIcon={false} outlineType="text" />
          </Box>
        </Grid>
        <Grid item>
          <Typography variant="caption" sx={{ color: textColor }}>{t('buttons.usage.iconOnly', 'Icon only')}</Typography>
          <Box sx={{ mt: 0.5 }}>
            <ButtonsOutline themeMode={mode} label="" outlineType="text" />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

// Outline components (Danger)
const OutlineDangerGroup = ({ mode, title }) => {
  const { t } = useTranslation();
  const sizeLabel = (s) => sizeLabelOf(t, s);
  const stateLabel = (st) => stateLabelOf(t, st);
  const label = t('buttons.label', 'Button');
  return (
    <Box sx={{ p: 2, border: '1px dashed #DDDFE4', borderRadius: '8px', backgroundColor: mode === 'dark' ? ColorTokens.gray['900'] : '#FFFFFF' }}>
      <Typography variant="body2" sx={{ mb: 1, color: mode === 'dark' ? '#E5E7EB' : '#323539' }}>{title}</Typography>
      <Grid container spacing={1}>
        <Grid item xs={12}>
          <Grid container spacing={1} sx={{ pl: 10 }}>
            {sizes.map((s) => (
              <Grid key={s} item xs="auto">
                <Typography variant="caption" color="text.secondary">{sizeLabel(s)}</Typography>
              </Grid>
            ))}
          </Grid>
        </Grid>
        {states.map((state) => (
          <Grid key={state} item xs={12}>
            <Grid container spacing={1} alignItems="center">
              <Grid item xs="auto" sx={{ width: 90 }}>
                <Typography variant="caption" color="text.secondary">{stateLabel(state)}</Typography>
              </Grid>
              {sizes.map((size) => (
                <Grid key={size} item xs="auto">
                  <ButtonsOutline
                    label={label}
                    size={size}
                    themeMode={mode}
                    state={state}
                    outlineType="danger"
                  />
                </Grid>
              ))}
            </Grid>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

const OutlineDangerExampleGroup = ({ mode, title }) => {
  const { t } = useTranslation();
  const [size, setSize] = React.useState('small');
  const [state, setState] = React.useState('default');
  const label = t('buttons.label', 'Button');
  const sizeLabel = (s) => sizeLabelOf(t, s);
  const stateLabel = (st) => stateLabelOf(t, st);
  const labelColor = mode === 'dark' ? '#E5E7EB' : 'inherit';
  return (
    <Box sx={{ p: 2, border: '1px dashed #DDDFE4', borderRadius: '8px', backgroundColor: mode === 'dark' ? ColorTokens.gray['900'] : '#FFFFFF' }}>
      <Typography variant="body2" sx={{ mb: 1, color: mode === 'dark' ? '#E5E7EB' : '#323539' }}>{title}</Typography>
      <Grid container spacing={2} alignItems="center" sx={{ mb: 1 }}>
        <Grid item xs={12} md="auto">
          <RadioGroup row value={size} onChange={(e) => setSize(e.target.value)}>
            {sizes.map((s) => (
              <FormControlLabel key={s} value={s} control={<Radio size="small" />} label={sizeLabel(s)} sx={{ color: labelColor, mr: 1 }} />
            ))}
          </RadioGroup>
        </Grid>
        <Grid item xs={12} md="auto">
          <RadioGroup row value={state} onChange={(e) => setState(e.target.value)}>
            {states.map((st) => (
              <FormControlLabel key={st} value={st} control={<Radio size="small" />} label={stateLabel(st)} sx={{ color: labelColor, mr: 1 }} />
            ))}
          </RadioGroup>
        </Grid>
      </Grid>
      <ButtonsOutline label={label} size={size} themeMode={mode} state={state} outlineType="danger" />
    </Box>
  );
};

const OutlineDangerUsageGroup = ({ mode, title }) => {
  const { t } = useTranslation();
  const label = t('buttons.label', 'Button');
  const textColor = mode === 'dark' ? '#E5E7EB' : '#323539';
  return (
    <Box sx={{ p: 2, border: '1px dashed #DDDFE4', borderRadius: '8px', backgroundColor: mode === 'dark' ? ColorTokens.gray['900'] : '#FFFFFF' }}>
      <Typography variant="body2" sx={{ mb: 1, color: textColor }}>{title}</Typography>
      <Grid container spacing={2} alignItems="center">
        <Grid item>
          <Typography variant="caption" sx={{ color: textColor }}>{t('buttons.usage.textOnly', 'Text only')}</Typography>
          <Box sx={{ mt: 0.5 }}>
            <ButtonsOutline themeMode={mode} label={label} showLeftIcon={false} showRightIcon={false} outlineType="danger" />
          </Box>
        </Grid>
        <Grid item>
          <Typography variant="caption" sx={{ color: textColor }}>{t('buttons.usage.leftIcon', 'Left icon')}</Typography>
          <Box sx={{ mt: 0.5 }}>
            <ButtonsOutline themeMode={mode} label={label} showRightIcon={false} outlineType="danger" />
          </Box>
        </Grid>
        <Grid item>
          <Typography variant="caption" sx={{ color: textColor }}>{t('buttons.usage.rightIcon', 'Right icon')}</Typography>
          <Box sx={{ mt: 0.5 }}>
            <ButtonsOutline themeMode={mode} label={label} showLeftIcon={false} outlineType="danger" />
          </Box>
        </Grid>
        <Grid item>
          <Typography variant="caption" sx={{ color: textColor }}>{t('buttons.usage.iconOnly', 'Icon only')}</Typography>
          <Box sx={{ mt: 0.5 }}>
            <ButtonsOutline themeMode={mode} label="" outlineType="danger" />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

// Outline components (Stroke)
const OutlineGroup = ({ mode, title }) => {
  const { t } = useTranslation();
  const sizeLabel = (s) => sizeLabelOf(t, s);
  const stateLabel = (st) => stateLabelOf(t, st);
  const label = t('buttons.label', 'Button');
  return (
    <Box sx={{ p: 2, border: '1px dashed #DDDFE4', borderRadius: '8px', backgroundColor: mode === 'dark' ? ColorTokens.gray['900'] : '#FFFFFF' }}>
      <Typography variant="body2" sx={{ mb: 1, color: mode === 'dark' ? '#E5E7EB' : '#323539' }}>{title}</Typography>
      <Grid container spacing={1}>
        <Grid item xs={12}>
          <Grid container spacing={1} sx={{ pl: 10 }}>
            {sizes.map((s) => (
              <Grid key={s} item xs="auto">
                <Typography variant="caption" color="text.secondary">{sizeLabel(s)}</Typography>
              </Grid>
            ))}
          </Grid>
        </Grid>
        {states.map((state) => (
          <Grid key={state} item xs={12}>
            <Grid container spacing={1} alignItems="center">
              <Grid item xs="auto" sx={{ width: 90 }}>
                <Typography variant="caption" color="text.secondary">{stateLabel(state)}</Typography>
              </Grid>
              {sizes.map((size) => (
                <Grid key={size} item xs="auto">
                  <ButtonsOutline
                    label={label}
                    size={size}
                    themeMode={mode}
                    state={state}
                    outlineType="stroke"
                  />
                </Grid>
              ))}
            </Grid>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

const OutlineExampleGroup = ({ mode, title }) => {
  const { t } = useTranslation();
  const [size, setSize] = React.useState('small');
  const [state, setState] = React.useState('default');
  const label = t('buttons.label', 'Button');
  const sizeLabel = (s) => sizeLabelOf(t, s);
  const stateLabel = (st) => stateLabelOf(t, st);
  const labelColor = mode === 'dark' ? '#E5E7EB' : 'inherit';
  return (
    <Box sx={{ p: 2, border: '1px dashed #DDDFE4', borderRadius: '8px', backgroundColor: mode === 'dark' ? ColorTokens.gray['900'] : '#FFFFFF' }}>
      <Typography variant="body2" sx={{ mb: 1, color: mode === 'dark' ? '#E5E7EB' : '#323539' }}>{title}</Typography>
      <Grid container spacing={2} alignItems="center" sx={{ mb: 1 }}>
        <Grid item xs={12} md="auto">
          <RadioGroup row value={size} onChange={(e) => setSize(e.target.value)}>
            {sizes.map((s) => (
              <FormControlLabel key={s} value={s} control={<Radio size="small" />} label={sizeLabel(s)} sx={{ color: labelColor, mr: 1 }} />
            ))}
          </RadioGroup>
        </Grid>
        <Grid item xs={12} md="auto">
          <RadioGroup row value={state} onChange={(e) => setState(e.target.value)}>
            {states.map((st) => (
              <FormControlLabel key={st} value={st} control={<Radio size="small" />} label={stateLabel(st)} sx={{ color: labelColor, mr: 1 }} />
            ))}
          </RadioGroup>
        </Grid>
      </Grid>
      <ButtonsOutline label={label} size={size} themeMode={mode} state={state} outlineType="stroke" />
    </Box>
  );
};

const OutlineUsageGroup = ({ mode, title }) => {
  const { t } = useTranslation();
  const label = t('buttons.label', 'Button');
  const textColor = mode === 'dark' ? '#E5E7EB' : '#323539';
  return (
    <Box sx={{ p: 2, border: '1px dashed #DDDFE4', borderRadius: '8px', backgroundColor: mode === 'dark' ? ColorTokens.gray['900'] : '#FFFFFF' }}>
      <Typography variant="body2" sx={{ mb: 1, color: textColor }}>{title}</Typography>
      <Grid container spacing={2} alignItems="center">
        <Grid item>
          <Typography variant="caption" sx={{ color: textColor }}>{t('buttons.usage.textOnly', 'Text only')}</Typography>
          <Box sx={{ mt: 0.5 }}>
            <ButtonsOutline themeMode={mode} label={label} showLeftIcon={false} showRightIcon={false} outlineType="stroke" />
          </Box>
        </Grid>
        <Grid item>
          <Typography variant="caption" sx={{ color: textColor }}>{t('buttons.usage.leftIcon', 'Left icon')}</Typography>
          <Box sx={{ mt: 0.5 }}>
            <ButtonsOutline themeMode={mode} label={label} showRightIcon={false} outlineType="stroke" />
          </Box>
        </Grid>
        <Grid item>
          <Typography variant="caption" sx={{ color: textColor }}>{t('buttons.usage.rightIcon', 'Right icon')}</Typography>
          <Box sx={{ mt: 0.5 }}>
            <ButtonsOutline themeMode={mode} label={label} showLeftIcon={false} outlineType="stroke" />
          </Box>
        </Grid>
        <Grid item>
          <Typography variant="caption" sx={{ color: textColor }}>{t('buttons.usage.iconOnly', 'Icon only')}</Typography>
          <Box sx={{ mt: 0.5 }}>
            <ButtonsOutline themeMode={mode} label="" outlineType="stroke" />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

const Group = ({ mode, title, destructive }) => {
  const { t } = useTranslation();
  const sizeLabel = (s) => sizeLabelOf(t, s);
  const stateLabel = (st) => stateLabelOf(t, st);
  const label = t('buttons.label', 'Button');
  return (
  <Box sx={{
    p: 2,
    border: '1px dashed #DDDFE4',
    borderRadius: '8px',
    backgroundColor: mode === 'dark' ? ColorTokens.gray['900'] : '#FFFFFF',
  }}>
    <Typography variant="body2" sx={{ mb: 1, color: mode === 'dark' ? '#E5E7EB' : '#323539' }}>
      {title}
    </Typography>
    <Grid container spacing={1}>
      <Grid item xs={12}>
        <Grid container spacing={1} sx={{ pl: 10 }}>
          {sizes.map((s) => (
            <Grid key={s} item xs="auto">
              <Typography variant="caption" color="text.secondary">
                {sizeLabel(s)}
              </Typography>
            </Grid>
          ))}
        </Grid>
      </Grid>
      {states.map((state) => (
        <Grid key={state} item xs={12}>
          <Grid container spacing={1} alignItems="center">
            <Grid item xs="auto" sx={{ width: 90 }}>
              <Typography variant="caption" color="text.secondary">
                {stateLabel(state)}
              </Typography>
            </Grid>
            {sizes.map((size) => (
              <Grid key={size} item xs="auto">
                <ButtonsFilled
                  label={label}
                  size={size}
                  themeMode={mode}
                  hierarchy="primary"
                  state={state}
                  destructive={!!destructive}
                />
              </Grid>
            ))}
          </Grid>
        </Grid>
      ))}
    </Grid>
  </Box>
  );
};

const ExampleGroup = ({ mode, title, destructive }) => {
  const { t } = useTranslation();
  const [size, setSize] = React.useState('small');
  const [state, setState] = React.useState('default');
  const label = t('buttons.label', 'Button');
  const sizeLabel = (s) => sizeLabelOf(t, s);
  const stateLabel = (st) => stateLabelOf(t, st);

  const labelColor = mode === 'dark' ? '#E5E7EB' : 'inherit';

  return (
    <Box sx={{
      p: 2,
      border: '1px dashed #DDDFE4',
      borderRadius: '8px',
      backgroundColor: mode === 'dark' ? ColorTokens.gray['900'] : '#FFFFFF',
    }}>
      <Typography variant="body2" sx={{ mb: 1, color: mode === 'dark' ? '#E5E7EB' : '#323539' }}>
        {title}
      </Typography>
      <Grid container spacing={2} alignItems="center" sx={{ mb: 1 }}>
        <Grid item xs={12} md="auto">
          <RadioGroup row value={size} onChange={(e) => setSize(e.target.value)}>
            {sizes.map((s) => (
              <FormControlLabel
                key={s}
                value={s}
                control={<Radio size="small" />}
                label={sizeLabel(s)}
                sx={{ color: labelColor, mr: 1 }}
              />
            ))}
          </RadioGroup>
        </Grid>
        <Grid item xs={12} md="auto">
          <RadioGroup row value={state} onChange={(e) => setState(e.target.value)}>
            {states.map((st) => (
              <FormControlLabel
                key={st}
                value={st}
                control={<Radio size="small" />}
                label={stateLabel(st)}
                sx={{ color: labelColor, mr: 1 }}
              />
            ))}
          </RadioGroup>
        </Grid>
      </Grid>
      <ButtonsFilled
        label={label}
        size={size}
        themeMode={mode}
        hierarchy="primary"
        state={state}
        destructive={!!destructive}
      />
    </Box>
  );
};

const UsageGroup = ({ mode, title, destructive }) => {
  const { t } = useTranslation();
  const label = t('buttons.label', 'Button');
  const textColor = mode === 'dark' ? '#E5E7EB' : '#323539';
  return (
    <Box sx={{
      p: 2,
      border: '1px dashed #DDDFE4',
      borderRadius: '8px',
      backgroundColor: mode === 'dark' ? ColorTokens.gray['900'] : '#FFFFFF',
    }}>
      <Typography variant="body2" sx={{ mb: 1, color: textColor }}>{title}</Typography>
      <Grid container spacing={2} alignItems="center">
        <Grid item>
          <Typography variant="caption" sx={{ color: textColor }}>{t('buttons.usage.textOnly', 'Text only')}</Typography>
          <Box sx={{ mt: 0.5 }}>
            <ButtonsFilled themeMode={mode} label={label} showLeftIcon={false} showRightIcon={false} destructive={!!destructive} />
          </Box>
        </Grid>
        <Grid item>
          <Typography variant="caption" sx={{ color: textColor }}>{t('buttons.usage.leftIcon', 'Left icon')}</Typography>
          <Box sx={{ mt: 0.5 }}>
            <ButtonsFilled themeMode={mode} label={label} showRightIcon={false} destructive={!!destructive} />
          </Box>
        </Grid>
        <Grid item>
          <Typography variant="caption" sx={{ color: textColor }}>{t('buttons.usage.rightIcon', 'Right icon')}</Typography>
          <Box sx={{ mt: 0.5 }}>
            <ButtonsFilled themeMode={mode} label={label} showLeftIcon={false} destructive={!!destructive} />
          </Box>
        </Grid>
        <Grid item>
          <Typography variant="caption" sx={{ color: textColor }}>{t('buttons.usage.iconOnly', 'Icon only')}</Typography>
          <Box sx={{ mt: 0.5 }}>
            <ButtonsFilled themeMode={mode} label="" destructive={!!destructive} />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

const ButtonsSection = () => {
  const { t } = useTranslation();

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Typography variant="subtitle2">{t('buttons.buttonFill', 'Button fill')}</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <Group mode="light" title={t('buttons.light', 'Light')} />
        </Grid>
        <Grid item xs={12} md={6}>
          <Group mode="dark" title={t('buttons.dark', 'Dark')} />
        </Grid>
      </Grid>
      <Typography variant="subtitle2">{t('buttons.buttonFillExample', 'Button fill example')}</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <ExampleGroup mode="light" title={t('buttons.light', 'Light')} />
        </Grid>
        <Grid item xs={12} md={6}>
          <ExampleGroup mode="dark" title={t('buttons.dark', 'Dark')} />
        </Grid>
      </Grid>
      <Typography variant="subtitle2">{t('buttons.buttonFillUsage', 'Button fill usage')}</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <UsageGroup mode="light" title={t('buttons.light', 'Light')} />
        </Grid>
        <Grid item xs={12} md={6}>
          <UsageGroup mode="dark" title={t('buttons.dark', 'Dark')} />
        </Grid>
      </Grid>
      <Typography variant="subtitle2">{t('buttons.buttonFillDocs', 'Usage notes')}</Typography>
      <Box sx={{ p: 2, border: '1px dashed #DDDFE4', borderRadius: '8px' }}>
        <Typography variant="caption" sx={{ display: 'block', mb: 1 }}>
          {t('buttons.docs.import', 'Import')}
        </Typography>
        <Box component="pre" sx={{ m: 0, p: 1, bgcolor: '#F8F9FB', borderRadius: 1, fontSize: 12, overflow: 'auto' }}>
{`import { ButtonsFilled } from '../components/buttons';
import { Check, ChevronRight } from 'lucide-react';`}
        </Box>

        <Typography variant="caption" sx={{ display: 'block', mt: 2, mb: 1 }}>
          {t('buttons.docs.size', 'Sizes (S/M/L)')}
        </Typography>
        <Box component="pre" sx={{ m: 0, p: 1, bgcolor: '#F8F9FB', borderRadius: 1, fontSize: 12, overflow: 'auto' }}>
{`<ButtonsFilled size="small" label="S" />
<ButtonsFilled size="medium" label="M" />
<ButtonsFilled size="large" label="L" />`}
        </Box>

        <Typography variant="caption" sx={{ display: 'block', mt: 2, mb: 1 }}>
          {t('buttons.docs.icons', 'Icons (left/right/custom)')}
        </Typography>
        <Box component="pre" sx={{ m: 0, p: 1, bgcolor: '#F8F9FB', borderRadius: 1, fontSize: 12, overflow: 'auto' }}>
{`<ButtonsFilled label="OK" startIcon={<Check />} endIcon={<ChevronRight />} />
<ButtonsFilled label="Next" showLeftIcon={false} />
<ButtonsFilled label="Back" showRightIcon={false} />`}
        </Box>

        <Typography variant="caption" sx={{ display: 'block', mt: 2, mb: 1 }}>
          {t('buttons.docs.iconOnly', 'Icon only')}
        </Typography>
        <Box component="pre" sx={{ m: 0, p: 1, bgcolor: '#F8F9FB', borderRadius: 1, fontSize: 12, overflow: 'auto' }}>
{`<ButtonsFilled label="" startIcon={<Check />} />`}
        </Box>

        <Typography variant="caption" sx={{ display: 'block', mt: 2, mb: 1 }}>
          {t('buttons.docs.theme', 'Auto theme (Light/Dark)')}
        </Typography>
        <Box component="pre" sx={{ m: 0, p: 1, bgcolor: '#F8F9FB', borderRadius: 1, fontSize: 12, overflow: 'auto' }}>
{`// themeMode is optional. If omitted, it uses MUI theme mode.
<ButtonsFilled label="Action" />`}
        </Box>
      </Box>
      <Typography variant="subtitle2">{t('buttons.buttonFillDanger', 'Button fill Danger')}</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <Group mode="light" title={t('buttons.light', 'Light')} destructive />
        </Grid>
        <Grid item xs={12} md={6}>
          <Group mode="dark" title={t('buttons.dark', 'Dark')} destructive />
        </Grid>
      </Grid>
      <Typography variant="subtitle2">{t('buttons.buttonFillDangerExample', 'Button fill Danger example')}</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <ExampleGroup mode="light" title={t('buttons.light', 'Light')} destructive />
        </Grid>
        <Grid item xs={12} md={6}>
          <ExampleGroup mode="dark" title={t('buttons.dark', 'Dark')} destructive />
        </Grid>
      </Grid>
      <Typography variant="subtitle2">{t('buttons.buttonFillDangerUsage', 'Button fill Danger usage')}</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <UsageGroup mode="light" title={t('buttons.light', 'Light')} destructive />
        </Grid>
        <Grid item xs={12} md={6}>
          <UsageGroup mode="dark" title={t('buttons.dark', 'Dark')} destructive />
        </Grid>
      </Grid>
      <Typography variant="subtitle2">{t('buttons.buttonFillDangerDocs', 'Usage notes')}</Typography>
      <Box sx={{ p: 2, border: '1px dashed #DDDFE4', borderRadius: '8px' }}>
        <Box component="pre" sx={{ m: 0, p: 1, bgcolor: '#F8F9FB', borderRadius: 1, fontSize: 12, overflow: 'auto' }}>
{`// Danger variant
<ButtonsFilled destructive label="Delete" />
// Hover/Pressed follow error-800 / error-600 as configured`}
        </Box>
      </Box>

      {/* Outline - Stroke */}
      <Typography variant="subtitle2">{t('buttons.buttonOutlineStroke', 'Button outline Stroke')}</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <OutlineGroup mode="light" title={t('buttons.light', 'Light')} />
        </Grid>
        <Grid item xs={12} md={6}>
          <OutlineGroup mode="dark" title={t('buttons.dark', 'Dark')} />
        </Grid>
      </Grid>
      <Typography variant="subtitle2">{t('buttons.buttonOutlineStrokeExample', 'Button outline Stroke example')}</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <OutlineExampleGroup mode="light" title={t('buttons.light', 'Light')} />
        </Grid>
        <Grid item xs={12} md={6}>
          <OutlineExampleGroup mode="dark" title={t('buttons.dark', 'Dark')} />
        </Grid>
      </Grid>
      <Typography variant="subtitle2">{t('buttons.buttonOutlineStrokeUsage', 'Button outline Stroke usage')}</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <OutlineUsageGroup mode="light" title={t('buttons.light', 'Light')} />
        </Grid>
        <Grid item xs={12} md={6}>
          <OutlineUsageGroup mode="dark" title={t('buttons.dark', 'Dark')} />
        </Grid>
      </Grid>
      <Typography variant="subtitle2">{t('buttons.buttonOutlineStrokeDocs', 'Usage notes')}</Typography>
      <Box sx={{ p: 2, border: '1px dashed #DDDFE4', borderRadius: '8px' }}>
        <Box component="pre" sx={{ m: 0, p: 1, bgcolor: '#F8F9FB', borderRadius: 1, fontSize: 12, overflow: 'auto' }}>
{`import { ButtonsOutline } from '../components/buttons';
// Stroke outline
<ButtonsOutline label="Button" outlineType="stroke" />
// With icons
<ButtonsOutline label="Button" outlineType="stroke" startIcon={<CheckIcon />} endIcon={<KeyboardArrowRightIcon />} />
// Icon only
<ButtonsOutline label="" outlineType="stroke" startIcon={<CheckIcon />} />`}
        </Box>
      </Box>

      {/* Outline - Text */}
      <Typography variant="subtitle2">{t('buttons.buttonOutlineText', 'Button outline Text')}</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <OutlineTextGroup mode="light" title={t('buttons.light', 'Light')} />
        </Grid>
        <Grid item xs={12} md={6}>
          <OutlineTextGroup mode="dark" title={t('buttons.dark', 'Dark')} />
        </Grid>
      </Grid>
      <Typography variant="subtitle2">{t('buttons.buttonOutlineTextExample', 'Button outline Text example')}</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <OutlineTextExampleGroup mode="light" title={t('buttons.light', 'Light')} />
        </Grid>
        <Grid item xs={12} md={6}>
          <OutlineTextExampleGroup mode="dark" title={t('buttons.dark', 'Dark')} />
        </Grid>
      </Grid>
      <Typography variant="subtitle2">{t('buttons.buttonOutlineTextUsage', 'Button outline Text usage')}</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <OutlineTextUsageGroup mode="light" title={t('buttons.light', 'Light')} />
        </Grid>
        <Grid item xs={12} md={6}>
          <OutlineTextUsageGroup mode="dark" title={t('buttons.dark', 'Dark')} />
        </Grid>
      </Grid>
      <Typography variant="subtitle2">{t('buttons.buttonOutlineTextDocs', 'Usage notes')}</Typography>
      <Box sx={{ p: 2, border: '1px dashed #DDDFE4', borderRadius: '8px' }}>
        <Box component="pre" sx={{ m: 0, p: 1, bgcolor: '#F8F9FB', borderRadius: 1, fontSize: 12, overflow: 'auto' }}>
{`import { ButtonsOutline } from '../components/buttons';
// Text outline (no border/fill)
<ButtonsOutline label="Button" outlineType="text" />
// Hover uses gradient text color (primary gradient)
<ButtonsOutline label="Button" outlineType="text" startIcon={<CheckIcon />} endIcon={<KeyboardArrowRightIcon />} />
// Icon only
<ButtonsOutline label="" outlineType="text" startIcon={<CheckIcon />} />`}
        </Box>
      </Box>

      {/* Outline - Danger */}
      <Typography variant="subtitle2">{t('buttons.buttonOutlineDanger', 'Button outline Danger')}</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <OutlineDangerGroup mode="light" title={t('buttons.light', 'Light')} />
        </Grid>
        <Grid item xs={12} md={6}>
          <OutlineDangerGroup mode="dark" title={t('buttons.dark', 'Dark')} />
        </Grid>
      </Grid>
      <Typography variant="subtitle2">{t('buttons.buttonOutlineDangerExample', 'Button outline Danger example')}</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <OutlineDangerExampleGroup mode="light" title={t('buttons.light', 'Light')} />
        </Grid>
        <Grid item xs={12} md={6}>
          <OutlineDangerExampleGroup mode="dark" title={t('buttons.dark', 'Dark')} />
        </Grid>
      </Grid>
      <Typography variant="subtitle2">{t('buttons.buttonOutlineDangerUsage', 'Button outline Danger usage')}</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <OutlineDangerUsageGroup mode="light" title={t('buttons.light', 'Light')} />
        </Grid>
        <Grid item xs={12} md={6}>
          <OutlineDangerUsageGroup mode="dark" title={t('buttons.dark', 'Dark')} />
        </Grid>
      </Grid>
      <Typography variant="subtitle2">{t('buttons.buttonOutlineDangerDocs', 'Usage notes')}</Typography>
      <Box sx={{ p: 2, border: '1px dashed #DDDFE4', borderRadius: '8px' }}>
        <Box component="pre" sx={{ m: 0, p: 1, bgcolor: '#F8F9FB', borderRadius: 1, fontSize: 12, overflow: 'auto' }}>
{`import { ButtonsOutline } from '../components/buttons';
// Danger outline
<ButtonsOutline label="Delete" outlineType="danger" />
// Hover gets darker red border; pressed keeps base red and pressed shadow
<ButtonsOutline label="Delete" outlineType="danger" startIcon={<CheckIcon />} endIcon={<KeyboardArrowRightIcon />} />
// Icon only
<ButtonsOutline label="" outlineType="danger" />`}
        </Box>
      </Box>
    </Box>
  );
};

export { ButtonsSection };
export default ButtonsSection;
