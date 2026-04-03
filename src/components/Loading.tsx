import React from 'react';
import PropTypes from 'prop-types';
import styles from "./Loading.module.css";

type LoadingProps = {
  type: string
  message: string
  size: number
};

const Loading: React.FC<LoadingProps> = ({ type = 'spinner', message = 'Loading...', size = '40px' }) => {
    return (
        
        <div className={styles.loadingContainer}>
          {type === 'spinner' ? (
            <div className={styles.spinner}
              style={{ width: size, height: size }}
            >
            </div>
          ) : (
            <div
            >
              <span className={styles.dotsSpan}></span><span className={styles.dotsSpan2ndChild}></span><span className={styles.dotsSpan3rdChild}></span>
            </div>
          )}
          {message && <p className="message">{message}</p>}
        </div>
    );
};

Loading.propTypes = {
  type: PropTypes.oneOf(['spinner', 'dots']),
  message: PropTypes.string,
  size: PropTypes.string
};

export default Loading;