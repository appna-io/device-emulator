function DeviceHardware({ screen, frame, openings }) {
  return (
    <div
      className="de-hardware"
      data-buttons={frame.buttons}
      style={{
        width: screen.width + frame.inline * 2,
        height: screen.height + frame.block * 2,
        borderRadius: frame.radius,
        '--de-inline': `${frame.inline}px`,
        '--de-block': `${frame.block}px`,
        '--de-band': `${frame.band}px`,
        '--de-metal': frame.color,
      }}
    >
      {openings.map((opening) => (
        <span key={opening.top} className="de-opening" style={opening} />
      ))}
    </div>
  );
}

function getStyles({ device, geometry, isBare, scale, showFrame }) {
  if (isBare) return {};
  const { screen, frame } = device;
  const { body, edge } = geometry;

  return {
    stage: { width: body.width * scale, height: body.height * scale },
    device: {
      ...body,
      borderRadius: showFrame ? frame.radius + frame.band : 0,
      '--de-scale': scale,
    },
    display: {
      inset: `${edge.height}px ${edge.width}px`,
      borderRadius: showFrame ? screen.radius : 0,
    },
  };
}

export default function DeviceBody({ view, children }) {
  const { orientation, showFrame } = view;
  const { screen, frame, openings, homeIndicator } = view.device;
  const styles = getStyles(view);

  return (
    <div className="de-stage" style={styles.stage}>
      <div className="de-device" data-orientation={orientation} style={styles.device}>
        <div className="de-display" style={styles.display}>
          {children}
          {homeIndicator && <span className="de-home-indicator" style={homeIndicator} />}
        </div>
        {showFrame && <DeviceHardware screen={screen} frame={frame} openings={openings} />}
      </div>
    </div>
  );
}
