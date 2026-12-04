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

export default function DeviceBody({ view, children }) {
  const { device, geometry, orientation, scale, showFrame } = view;
  const { screen, frame, openings, homeIndicator } = device;
  const { body, edge } = geometry;
  const bodyRadius = showFrame ? frame.radius + frame.band : 0;

  return (
    <div className="de-stage" style={{ width: body.width * scale, height: body.height * scale }}>
      <div
        className="de-device"
        data-orientation={orientation}
        style={{ ...body, borderRadius: bodyRadius, '--de-scale': scale }}
      >
        <div
          className="de-display"
          style={{
            inset: `${edge.height}px ${edge.width}px`,
            borderRadius: showFrame ? screen.radius : 0,
          }}
        >
          {children}
          {homeIndicator && <span className="de-home-indicator" style={homeIndicator} />}
        </div>
        {showFrame && <DeviceHardware screen={screen} frame={frame} openings={openings} />}
      </div>
    </div>
  );
}
